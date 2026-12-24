#!/usr/bin/env python3
"""
Siirt AI İçerik Fabrikası - Günlük Otomatik Fotoğraf & Sinematik Video Üretici
Google AI Studio (Gemini + Imagen + Veo) API kullanarak:
1. data/trends.json içindeki güncel Türkiye trendlerini okur.
2. Gemini ile günün Siirt konseptini, İngilizce görsel/video promptlarını ve
   Türkçe Instagram Reels paketini üretir.
3. Imagen ile 9:16 dikey kapak fotoğrafı (photo.png) üretir.
4. Veo ile 9:16 dikey sinematik AI videosu (reel.mp4) üretir.
5. Tüm çıktıları outputs/YYYY-MM-DD/ klasörüne ve outputs/latest.json'a kaydeder.
"""

from __future__ import annotations

import base64
import json
import os
import sys
import time
import urllib.error
import urllib.request
from datetime import datetime, timedelta, timezone
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent
TRENDS_FILE = ROOT_DIR / "data" / "trends.json"
OUTPUTS_DIR = ROOT_DIR / "outputs"

API_BASE = "https://generativelanguage.googleapis.com/v1beta"
GEMINI_TEXT_MODEL = os.environ.get("GEMINI_TEXT_MODEL", "gemini-2.5-flash")
IMAGEN_MODELS = [
    os.environ.get("IMAGEN_MODEL", "imagen-3.0-generate-002"),
    "imagen-4.0-generate-001",
]
VEO_MODELS = [
    os.environ.get("VEO_MODEL", "veo-2.0-generate-001"),
    "veo-3.0-generate-preview",
]


def api_request(
    url: str,
    api_key: str,
    payload: dict | None = None,
    timeout: int = 90,
) -> dict:
    data = json.dumps(payload).encode("utf-8") if payload is not None else None
    req = urllib.request.Request(
        url,
        data=data,
        method="POST" if data is not None else "GET",
        headers={
            "x-goog-api-key": api_key,
            "Content-Type": "application/json",
        },
    )
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return json.loads(resp.read().decode("utf-8"))


def download_binary(url: str, api_key: str, dest: Path, timeout: int = 180) -> None:
    req = urllib.request.Request(url, headers={"x-goog-api-key": api_key})
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        dest.write_bytes(resp.read())


def load_today_trends() -> list[str]:
    if not TRENDS_FILE.exists():
        return ["Tillo Işık Hadisesi", "Siirt Büryanı", "Botan Vadisi"]
    data = json.loads(TRENDS_FILE.read_text(encoding="utf-8"))
    return [t.get("title", "") for t in data.get("trends", [])[:8] if t.get("title")]


def generate_concept_with_gemini(api_key: str, trends: list[str]) -> dict:
    trends_text = "\n".join(f"- {t}" for t in trends)
    prompt = f"""
Sen Siirt temalı viral bir yapay zeka Instagram sayfasının kreatif direktörüsün.
Bugünün Türkiye trendleri:
{trends_text}

Siirt'in yerel unsurlarından birini seç (Tillo Işık Hadisesi, Delikli Taş / Rasıl Hacar,
Botan Vadisi Milli Parkı, Siirt Büryanı, Perde Pilavı, Cas Evleri / Ulu Cami veya
Kurtalan/Pervari/Şirvan/Eruh/Baykan/Tillo ilçelerinden biri) ve bugünün trendlerinden
biriyle yaratıcı bir şekilde eşleştir.

SADECE geçerli bir JSON objesi döndür, başka hiçbir açıklama ekleme:
{{
  "title": "Kısa Türkçe başlık (örn: Tillo Işık Hadisesi × Cyberpunk 2077)",
  "siirt_element": "Seçilen Siirt unsuru",
  "style": "Seçilen AI estetik stili",
  "trend_used": "İlham alınan trend başlığı",
  "image_prompt": "Detailed vertical 9:16 photorealistic/stylized English prompt for Imagen with warm Tillo golden amber highlights, rich textures, no text or watermarks.",
  "video_prompt": "Detailed vertical 9:16 cinematic motion English prompt for Veo with smooth camera movement (drone sweep, dolly-in, volumetric light rays), 24fps, no text.",
  "reels_hook": "İlk 3 saniyede izleyiciyi durduracak çarpıcı Türkçe kanca cümlesi",
  "instagram_caption": "Merak uyandıran Türkçe açıklama metni + yoruma davet eden soru (CTA)",
  "hashtags": "#Siirt #SiirtAI #BotanVadisi #Tillo #Keşfet #ReelsTürkiye"
}}
""".strip()

    url = f"{API_BASE}/models/{GEMINI_TEXT_MODEL}:generateContent"
    body = {
        "contents": [{"parts": [{"text": prompt}]}],
        "generationConfig": {
            "temperature": 0.9,
            "responseMimeType": "application/json",
        },
    }
    resp = api_request(url, api_key, body)
    text = resp["candidates"][0]["content"]["parts"][0]["text"]
    return json.loads(text)


def generate_photo_with_imagen(api_key: str, image_prompt: str, out_path: Path) -> tuple[bool, str]:
    last_err = ""
    for model in IMAGEN_MODELS:
        url = f"{API_BASE}/models/{model}:predict"
        body = {
            "instances": [{"prompt": image_prompt}],
            "parameters": {
                "sampleCount": 1,
                "aspectRatio": "9:16",
            },
        }
        try:
            resp = api_request(url, api_key, body, timeout=120)
            preds = resp.get("predictions", [])
            if preds and preds[0].get("bytesBase64Encoded"):
                out_path.write_bytes(base64.b64decode(preds[0]["bytesBase64Encoded"]))
                return True, f"Imagen ({model}) ile 9:16 fotoğraf üretildi."
        except urllib.error.HTTPError as exc:
            detail = exc.read().decode("utf-8", errors="ignore")[:300]
            last_err = f"{model} HTTP {exc.code}: {detail}"
        except Exception as exc:  # noqa: BLE001
            last_err = f"{model} hatası: {exc}"
    return False, last_err


def generate_video_with_veo(api_key: str, video_prompt: str, out_path: Path) -> tuple[bool, str]:
    last_err = ""
    for model in VEO_MODELS:
        url = f"{API_BASE}/models/{model}:predictLongRunning"
        body = {
            "instances": [{"prompt": video_prompt}],
            "parameters": {
                "aspectRatio": "9:16",
                "personGeneration": "allow_adult",
            },
        }
        try:
            op = api_request(url, api_key, body, timeout=90)
            op_name = op.get("name")
            if not op_name:
                last_err = f"{model}: Operasyon adı dönmedi."
                continue

            print(f"[INFO] Veo ({model}) video üretimi başlatıldı: {op_name}")
            poll_url = f"{API_BASE}/{op_name}"

            # En fazla 8 dakika bekle (her 15 saniyede bir kontrol)
            for _ in range(32):
                time.sleep(15)
                status = api_request(poll_url, api_key, payload=None, timeout=60)
                if not status.get("done"):
                    print("[INFO] Veo video işleniyor...")
                    continue

                if status.get("error"):
                    last_err = f"{model} işlem hatası: {status['error']}"
                    break

                # Video URI'sini bul
                response_obj = status.get("response", {})
                samples = (
                    response_obj.get("generateVideoResponse", {}).get("generatedSamples")
                    or response_obj.get("predictions")
                    or []
                )
                video_uri = None
                if samples:
                    first = samples[0]
                    video_uri = (
                        first.get("video", {}).get("uri")
                        or first.get("uri")
                    )

                if video_uri:
                    download_binary(video_uri, api_key, out_path)
                    return True, f"Veo ({model}) ile 9:16 sinematik video üretildi."

                last_err = f"{model}: Video URI bulunamadı."
                break
        except urllib.error.HTTPError as exc:
            detail = exc.read().decode("utf-8", errors="ignore")[:300]
            last_err = f"{model} HTTP {exc.code}: {detail}"
        except Exception as exc:  # noqa: BLE001
            last_err = f"{model} hatası: {exc}"
    return False, last_err


def main() -> int:
    api_key = os.environ.get("GEMINI_API_KEY", "").strip()
    if not api_key:
        print("[ERROR] GEMINI_API_KEY ortam değişkeni tanımlı değil.", file=sys.stderr)
        return 1

    tr_tz = timezone(timedelta(hours=3))
    now = datetime.now(tr_tz)
    date_slug = now.strftime("%Y-%m-%d")
    day_dir = OUTPUTS_DIR / date_slug
    day_dir.mkdir(parents=True, exist_ok=True)

    trends = load_today_trends()
    print(f"[INFO] {len(trends)} trend yüklendi. Gemini ile günün Siirt konsepti oluşturuluyor...")
    concept = generate_concept_with_gemini(api_key, trends)
    print(f"[OK] Konsept: {concept.get('title')}")

    photo_path = day_dir / "photo.png"
    video_path = day_dir / "reel.mp4"

    photo_ok, photo_msg = generate_photo_with_imagen(api_key, concept["image_prompt"], photo_path)
    print(f"[{'OK' if photo_ok else 'WARN'}] Fotoğraf: {photo_msg}")

    video_ok, video_msg = generate_video_with_veo(api_key, concept["video_prompt"], video_path)
    print(f"[{'OK' if video_ok else 'WARN'}] Video: {video_msg}")

    # Kopyala-yapıştır Instagram paketi
    ig_text = "\n".join(
        [
            f"=== {concept.get('title', 'Siirt AI Günlük Paket')} ({date_slug}) ===",
            "",
            f"🎬 REELS HOOK (İLK 3 SANİYE):",
            concept.get("reels_hook", ""),
            "",
            "📝 AÇIKLAMA & CTA:",
            concept.get("instagram_caption", ""),
            "",
            "🏷️ HASHTAGLER:",
            concept.get("hashtags", ""),
            "",
            "🎨 GÖRSEL PROMPTU:",
            concept.get("image_prompt", ""),
            "",
            "🎥 VIDEO PROMPTU:",
            concept.get("video_prompt", ""),
        ]
    )
    (day_dir / "instagram_paket.txt").write_text(ig_text + "\n", encoding="utf-8")

    summary = {
        "date": date_slug,
        "generated_at": now.isoformat(timespec="seconds"),
        "concept": concept,
        "assets": {
            "photo": f"outputs/{date_slug}/photo.png" if photo_ok else None,
            "video": f"outputs/{date_slug}/reel.mp4" if video_ok else None,
            "instagram_text": f"outputs/{date_slug}/instagram_paket.txt",
        },
        "status": {
            "photo_ok": photo_ok,
            "photo_message": photo_msg,
            "video_ok": video_ok,
            "video_message": video_msg,
        },
    }
    (day_dir / "package.json").write_text(
        json.dumps(summary, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )
    (OUTPUTS_DIR / "latest.json").write_text(
        json.dumps(summary, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )

    print(f"[DONE] Günlük paket hazır: {day_dir}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

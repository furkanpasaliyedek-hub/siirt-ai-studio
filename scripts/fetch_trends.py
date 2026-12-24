#!/usr/bin/env python3
"""
Siirt AI İçerik Fabrikası - Ücretsiz Trend Çekme Scripti
Harici ücretli API kullanmadan Google Trends Türkiye RSS akışından (ve yedek RSS
kaynaklarından) güncel başlıkları çeker ve data/trends.json dosyasına yazar.
Bağlantı veya ayrıştırma hatası olursa mevcut data/trends.json dosyasını korur.
"""

from __future__ import annotations

import json
import sys
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timezone, timedelta
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent
DATA_FILE = ROOT_DIR / "data" / "trends.json"

RSS_SOURCES = [
    {
        "name": "Google Trends Türkiye (RSS)",
        "url": "https://trends.google.com/trending/rss?geo=TR",
        "type": "google_trends",
    },
    {
        "name": "Google Haberler Türkiye (Gündem)",
        "url": "https://news.google.com/rss?hl=tr&gl=TR&ceid=TR:tr",
        "type": "google_news",
    },
]

MAX_TRENDS = 12
REQUEST_TIMEOUT = 15

# Trend başlıklarını Siirt içerik açılarına eşleştiren basit kural seti
ANGLE_HINTS = [
    (("yemek", "lezzet", "kebap", "mutfak", "gastronomi", "fiyat", "ramazan", "bal"),
     "Gastronomi",
     "Siirt Büryanı, Perde Pilavı veya Pervari balı üzerinden mizahi ya da iştah açıcı makro Reels kurgula."),
    (("hava", "kar", "yağmur", "kış", "güneş", "gündönümü", "deprem", "doğa", "orman"),
     "Doğa & Atmosfer",
     "Botan Vadisi veya Delikli Taş üzerinde dramatik atmosfer ve sinematik drone açısıyla yorumla."),
    (("yapay zeka", "ai", "teknoloji", "uzay", "bilim", "oyun", "telefon", "robot"),
     "Teknoloji & AI",
     "Tillo Işık Hadisesi'nin bilimsel mirası veya Siirt 2077 Cyberpunk konseptiyle birleştir."),
    (("film", "dizi", "sinema", "müzik", "şarkı", "oyuncu", "festival", "fragman"),
     "Kültür & Sanat",
     "Pixar 3D animasyon veya Dune sinematik estetiğiyle Siirt sokaklarına uyarla."),
    (("futbol", "maç", "spor", "derbi", "lig", "gol", "şampiyon"),
     "Spor & Gündem",
     "Konuşan Siirt Fıstığı veya Büryan maskotunun yerel şiveyle esprili gündem yorumu olarak kurgula."),
    (("tatil", "seyahat", "turizm", "uçak", "tren", "yol", "otel", "şehir"),
     "Seyahat",
     "Siirt'in 6 ilçesini (Kurtalan, Pervari, Şirvan, Eruh, Baykan, Tillo) tanıtan hızlı geçişli rota videosu yap."),
]


def infer_category_and_angle(title: str) -> tuple[str, str]:
    lowered = title.lower()
    for keywords, category, angle in ANGLE_HINTS:
        if any(kw in lowered for kw in keywords):
            return category, angle
    return (
        "Gündem & Viral",
        "Bu trendi Siirt'in yerel kültürü veya konuşan maskot formatıyla 15 saniyelik kancalı Reels'e uyarla.",
    )


def fetch_rss_xml(url: str) -> bytes:
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": (
                "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 "
                "(KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36"
            ),
            "Accept": "application/rss+xml, application/xml, text/xml;q=0.9, */*;q=0.8",
            "Accept-Language": "tr-TR,tr;q=0.9,en-US;q=0.8,en;q=0.7",
        },
    )
    with urllib.request.urlopen(req, timeout=REQUEST_TIMEOUT) as response:
        return response.read()


def parse_rss_items(xml_bytes: bytes, source_type: str) -> list[dict[str, str]]:
    root = ET.fromstring(xml_bytes)
    channel = root.find("channel")
    if channel is None:
        return []

    tr_tz = timezone(timedelta(hours=3))
    today_str = datetime.now(tr_tz).strftime("%Y-%m-%d")

    items: list[dict[str, str]] = []
    seen_titles: set[str] = set()

    for idx, item in enumerate(channel.findall("item"), start=1):
        title_el = item.find("title")
        if title_el is None or not title_el.text:
            continue

        raw_title = " ".join(title_el.text.strip().split())
        # Google News başlıklarındaki " - Kaynak Adı" ekini temizle
        if source_type == "google_news" and " - " in raw_title:
            raw_title = raw_title.rsplit(" - ", 1)[0].strip()

        if not raw_title or raw_title.lower() in seen_titles:
            continue
        seen_titles.add(raw_title.lower())

        traffic = "Trend"
        # Google Trends RSS namespace: ht:approx_traffic
        for child in item:
            if child.tag.endswith("approx_traffic") and child.text:
                traffic = child.text.strip()
                break

        category, siirt_angle = infer_category_and_angle(raw_title)

        items.append(
            {
                "id": f"trend-{idx}",
                "title": raw_title,
                "traffic": traffic,
                "category": category,
                "published": today_str,
                "siirt_angle": siirt_angle,
            }
        )

        if len(items) >= MAX_TRENDS:
            break

    return items


def save_trends_atomically(payload: dict) -> None:
    DATA_FILE.parent.mkdir(parents=True, exist_ok=True)
    tmp_file = DATA_FILE.with_suffix(".json.tmp")
    with tmp_file.open("w", encoding="utf-8") as fh:
        json.dump(payload, fh, ensure_ascii=False, indent=2)
        fh.write("\n")
    tmp_file.replace(DATA_FILE)


def main() -> int:
    tr_tz = timezone(timedelta(hours=3))
    now_iso = datetime.now(tr_tz).isoformat(timespec="seconds")

    for source in RSS_SOURCES:
        try:
            print(f"[INFO] Kaynak deneniyor: {source['name']} ({source['url']})")
            xml_bytes = fetch_rss_xml(source["url"])
            trends = parse_rss_items(xml_bytes, source["type"])
            if not trends:
                print(f"[WARN] {source['name']} boş veri döndürdü, sonraki kaynağa geçiliyor.")
                continue

            payload = {
                "updated_at": now_iso,
                "source": source["name"],
                "status": "ok",
                "trends": trends,
            }
            save_trends_atomically(payload)
            print(f"[OK] {len(trends)} trend başarıyla {DATA_FILE} dosyasına kaydedildi.")
            return 0

        except (urllib.error.URLError, TimeoutError, ET.ParseError, OSError) as exc:
            print(f"[WARN] {source['name']} alınamadı: {exc}", file=sys.stderr)

    # Tüm kaynaklar başarısız olursa mevcut trends.json bozulmaz
    print(
        "[SAFE-EXIT] Hiçbir RSS kaynağına ulaşılamadı. Mevcut data/trends.json korundu.",
        file=sys.stderr,
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

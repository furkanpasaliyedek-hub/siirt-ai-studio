# Siirt AI Stüdyo — İçerik Fabrikası

Siirt temalı yapay zeka Instagram hesabı için sıfır ekstra maliyetle (GitHub Pages + GitHub Actions + yerel AI akışı) çalışan mobil öncelikli içerik üretim paneli ve günlük trend otomasyonu.

## Dosya Yapısı

```text
siirt-ai-studio/
├── index.html                          # Mobil öncelikli web paneli
├── style.css                           # Gece gökyüzü & Tillo kehribar teması
├── app.js                              # Prompt motoru, Kanban (LocalStorage) & Araç Merkezi
├── data/
│   └── trends.json                     # Günlük otomatik güncellenen Türkiye trend verisi
├── scripts/
│   └── fetch_trends.py                 # Ücretsiz RSS trend çekici (harici kütüphanesiz)
└── .github/
    └── workflows/
        └── update-trends.yml           # Günlük otomatik commit/push GitHub Actions akışı
```

## Yerel Çalıştırma

```bash
python3 -m http.server 8000
```

Ardından tarayıcıda `http://localhost:8000` adresini açın.

## Trend Scriptini Manuel Test Etme

```bash
python3 scripts/fetch_trends.py
```

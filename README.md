# Memurium V0.2.0

Geliştirme prototipi. `index.html` çevrimdışı tek dosya; `node build.cjs` ile 22 sıralı JS kaynak modülünden üretilir.

Türkiye haritası: 81 il, il seçimi ve 1–3x yakınlaştırma; Ali Han Turkey-SVG-Map (MIT). Kaynaklar Profil altında. `ASSET_LICENSES.md`, `DESIGN_POLICY_V0.2.0.md`, `TEST_REPORT_V0.2.0.md`.

Testler: `for f in tests/*.cjs; do node "$f" index.html; done`; Chromium ve Python Playwright ile `for f in tests/*.py; do python "$f" index.html; done`. Gerçek origin depolaması taklit edilir. Android APK, gerçek üyelik, ödeme ve tam müfredat henüz yok.

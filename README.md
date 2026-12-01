# Memurium V0.1.3

Geliştirme prototipi, üretim yayını değildir. `index.html` tek dosya çevrimdışı önizleme; `node build.cjs` ile `src` modüllerinden yeniden üretilebilir.

Testler: `node tests/prototype.cjs index.html`, `node tests/education.cjs index.html`, `python tests/browser.py index.html`, `python tests/profiles.py index.html`, `python tests/education_browser.py index.html`. Python testleri Playwright + Chromium gerektirir. Gerçek origin depolama taklidi kullanılır.

İlk matematik ünitesi: 3 konu, 9 mikro ders, 9 örnek, 18 soru. Yerel profil bazlı ilerleme; gerçek hesap, sunucu yetkisi, ödeme ve tam müfredat henüz yok. Durum: PROJECT_STATUS.md (GitHub), testler: TEST_REPORT_V0.1.3.md.

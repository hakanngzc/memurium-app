# Memurium V0.1.9

Çevrimdışı geliştirme prototipi: `index.html`. Derleme: `node build.cjs`.
5 ders, 14 konu, 42 mikro ders ve hazır bilgi kartı, 84 bağımsız soru, 15 ayrı deneme sorusu, 2 kısa deneme ve 7 laboratuvar aracı. Yeni: EBOB/EKOK, Türkiye harita atölyesi, tarih kronolojisi, anayasal yetki eşleştirmesi, Türkçe doğru-yanlış/boşluk doldurma. Harita Natural Earth düşük çözünürlüklü admin-0 verisinden türetilmiştir; il/bölge sınırı değildir. Tam müfredat, gerçek üyelik/AI, sunucu hizmetleri ve tam deneme henüz yok.

Testler: `node tests/humanities.cjs index.html`, `python tests/humanities_browser.py index.html` ve diğer tüm `tests/*.cjs`, `tests/*.py`. Python testleri Playwright + Chromium gerektirir. Tarayıcı depolaması mock. Ayrıntı TEST_REPORT_V0.1.9.md.

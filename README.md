# Memurium V0.1.7

Geliştirme prototipi. Çevrimdışı tek dosya: `index.html`. Derleme: `node build.cjs`.
5 ders, 12 konu, 36 mikro ders, 72 bağımsız soru, 36 hazır kart ve 15 ayrı deneme sorusu (2 kısa deneme). Koç: Pomodoro/mola/serbest odak, günlük elle işaretlenebilir standart plan ve son 7 gün raporu. Tam müfredat, gerçek AI, üyelik, sunucu hizmetleri ve tam deneme henüz yok.

Testler: `node tests/coach.cjs index.html`, `python tests/coach_browser.py index.html` ve diğer tüm tests/*.cjs, tests/*.py. Python testleri Playwright + Chromium (CHROMIUM_PATH isteğe bağlı) gerektirir. Tarayıcı depolaması mock. Ayrıntı TEST_REPORT_V0.1.7.md.

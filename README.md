# Memurium V0.2.1

Çevrimdışı geliştirme prototipi. `node build.cjs` bağımsız `index.html` üretir. 25 JS modülü, 5 ders, 15 konu, 90 normal soru + 15 deneme sorusu, 45 bilgi kartı, 7 laboratuvar. Yanlış soru defteri ve yerel aralıklı tekrar, profil bazlı laboratuvar tamamlanma kayıtları. Kaynaklar Profil altında; hazır harita MIT lisanslıdır (ASSET_LICENSES.md).

Testler: `node tests/review.cjs index.html`, `python tests/review_browser.py index.html`; diğer betikler `tests/` içinde. Python testleri Playwright ve Chromium gerektirir; localStorage taklit edilir. Ayrıntı TEST_REPORT_V0.2.1.md. Üretim yayını ve gerçek servisler henüz yok.

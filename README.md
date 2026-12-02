# Memurium V0.2.2
Geliştirme prototipi, üretim yayını değil. `index.html` çevrimdışı tek dosya; `node build.cjs` ile `src` kaynaklarından yeniden oluşturulur.

16 konu, 48 mikro ders ve çözümlü örnek, 96 klasik banka sorusu, 12 interaktif soru, 15 ayrı deneme sorusu; 48 bilgi kartı, 7 laboratuvar. Dört interaktif soru türü ayrı öğrenme ve tekrar akışında, ortak günlük kota ve ilk çalışma istatistikleriyle çalışır. Klasik ve deneme formatı korunur. Merkezi Kaynaklar ekranı ve MIT il haritası korunur.

Testler: `for f in tests/*.cjs; do node "$f" index.html || exit; done`; `for f in tests/*.py; do python "$f" index.html || exit; done`. Chromium/Playwright gerekir. Mock localStorage; fiziksel Android ve gerçek origin henüz test edilmedi. Ayrıntı TEST_REPORT_V0.2.2.md. GitHub karar arşivi ve MASTER_PROMPT bağlayıcıdır.

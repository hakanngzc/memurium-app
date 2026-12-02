# Memurium V0.3.4
Geliştirme prototipi; `index.html` çevrimdışı tek dosya. `node build.cjs` ile yeniden üretilir.

Eğitim içeriği: 28 konu, 84 mikro ders, 168 klasik + 12 interaktif + 51 ayrı deneme sorusu, 84 bilgi kartı, 7 laboratuvar. Merkezi Kaynaklar ekranı korunur.

Atanma: KPSS 2026/1 üç düzeyin tam 1.106 program kaydı, 2.083 kontenjan, 2.082 yerleşen; 2025/1 üç düzeyin 1.391 program kaydı, 2.673 kontenjan ve 2.655 yerleşen ile birlikte 2.497 kayıt. 2026/1 tüm nitelik kodları eşleştirildi. 1.187 ayrı açıklama; 207 kullanılan kod. 2025/1 sonuçları ve nitelik kodları tam; otomatik uygunluk kararı veya güncel ilan yok.

PDF aktarımını yeniden doğrulama: 10 orijinal PDF'yi ayrı bir klasöre koy. `python tools/extract_osym_2026.py PDF_KLASORU extracted.json` ardından `python tools/merge_osym.py extracted.json merged.json`. `tools/osym-2026-1-manifest.json` dosyasındaki SHA256, sayfa ve satır sayılarını karşılaştır. Kaynak modüllerini `node build.cjs` ile derle. Aktarım araçları JSON üretir, otomatik yayımlamaz. PDF tablolarındaki özel koşulların yönlendirdiği ek kılavuz metinleri bu pakette yok.

Test: `for f in tests/*.cjs; do node "$f" index.html || exit; done`; tarayıcı testleri Python Playwright/Chromium ile, PDF sentetik testleri `python tests/import_osym_test.py`. Ayrıntı TEST_REPORT_V0.3.2.md. Fiziksel Android ve gerçek origin depolama henüz doğrulanmadı.

Tercih Stüdyosu: 2026/1 için öğrenim alan/dal kodu eşleşmesi, ayrı gerçek KPSS puanı ve geçmiş taban puan farkı, 30 sıralı tercih provası, üç kadro karşılaştırması, profil bazlı yerel kayıt. Ek koşulların tamamı denetlenmez; mezuniyet eşleşmesi iki dönemin ayrı sözlüğüyle hesaplanır; tercih listesi 2026/1 ile sınırlıdır. `node tests/studio.cjs index.html` ve `python tests/studio_browser.py index.html`.

Atama analizi: 81 ilde kadro, kontenjan ve taban puan haritası; dönem/unvan seçimi, şehir özeti, filtreli listeye geçiş ve ek şart kodu filtresi. 2025/1 tam sonuç arşivi; dönem karşılaştırması aynı kadronun trendi değildir. `node tests/analysis.cjs index.html` ve `python tests/analysis_browser.py index.html`.

V0.2.8: Çember ve daire, hareket problemleri, büyük harflerin kullanımı. 18 yeni özgün soru ve 9 mikro ders/kart. TEST_REPORT_V0.2.8.md. V0.2.9: 2025/1 tam sonuç arşivi ve 81 il analiz entegrasyonu. V0.3.0: 2025/1 tercih tabloları ve nitelik sözlükleri işlendi.

2025/1 yeniden aktarım: `python tools/extract_osym_2025.py PDF_KLASORU CIKTI_KLASORU` (Poppler pdftotext ve PyMuPDF). Çıktıları `tools/osym-2025-1-manifest.json` ile doğrula; JS dosyalarını src altına inceleyerek taşı. `node tests/history.cjs index.html` ve `python tests/history_browser.py index.html`.

2025/1 kılavuz aktarımı: `python tools/extract_guides_2025.py KILAVUZ_PDF_KLASORU guides.json` ve `python tools/merge_guides_2025.py guides.json src tools/osym-2025-1-guides-manifest.json`. Yedi PDF; önce sonuç modülleri mevcut olmalı. Dönem bazlı kod açıklamaları; karşılaştırma iki dönemde, tercih provası yalnız 2026/1.

V0.3.1: Paragrafta anlam, Mudanya ve Lozan, iklim tipleri ve yağış rejimi. 18 normal + 10 ayrı deneme sorusu, iki yeni mini branş denemesi. Paragraf metni öğrenme, klasik, deneme ve yanlış tekrar ekranlarına bağlandı. 323 mantık, 211 Chromium ve 4 sentetik PDF kontrolü; 538 kontrol. Kaynaklar ayrı ekranda; yeni harici görsel asset yok. Fiziksel Android doğrulaması açık.

V0.3.2: Paragrafın yapısı, akarsular ve havzalar, temel haklar. 18 klasik (6 yeni uzun paragraf), 20 deneme sorusu, iki 10 soruluk branş mini denemesi. Lisanslı 81 il geometrisi ders görselinde tekrar kullanıldı; yeni şemalar özgün. 365 VM, 222 Chromium, 4 sentetik PDF kontrolü; 591 kontrol. Android ve gerçek origin depolama açık.


V0.3.3: 28 konu, 84 mikro ders/kart, 168 klasik + 12 interaktif + 51 ayrı deneme sorusu (231), 7 mini deneme. Yeni tarih konuları ve gerçek 2025/1 ÖSYM arşivinden türetilen grafik/tablo soruları. 20/20 yüklenen PDF dosya özeti yeniden eşleşti. 394 VM + 234 Chromium + 4 sentetik PDF = 632/632. Kaynak denetimi ve sınırlar: TEST_REPORT_V0.3.3.md.

V0.3.4: 28 konu resmî kaynak kaydı, 84 mikro ders metni gözden geçirme, 11 ifade iyileştirmesi. 640 kontrol. Yeni kaynak kuralı: OFFICIAL_SOURCE_POLICY.md. Denetim: TEST_REPORT_V0.3.4.md ve tools/source-audit-034.json.

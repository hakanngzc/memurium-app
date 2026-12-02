# Memurium V0.5.1
Geliştirme prototipi; `index.html` çevrimdışı tek dosya. `node build.cjs` ile yeniden üretilir.

Eğitim içeriği: 53 konu, 159 mikro ders, 318 klasik + 12 interaktif + 83 ayrı deneme sorusu, 159 bilgi kartı, 7 laboratuvar. Merkezi Kaynaklar ekranı korunur.

Atanma: KPSS 2026/1 üç düzeyin tam 1.106 program kaydı, 2.083 kontenjan, 2.082 yerleşen; 2025/1 üç düzeyin 1.391 program kaydı, 2.673 kontenjan ve 2.655 yerleşen ile birlikte 2.497 kayıt. 2026/1 tüm nitelik kodları eşleştirildi. 1.187 ayrı açıklama; 207 kullanılan kod. 2025/1 sonuçları ve nitelik kodları tam; otomatik uygunluk kararı veya güncel ilan yok.

PDF aktarımını yeniden doğrulama: 10 orijinal PDF'yi ayrı bir klasöre koy. `python tools/extract_osym_2026.py PDF_KLASORU extracted.json` ardından `python tools/merge_osym.py extracted.json merged.json`. `tools/osym-2026-1-manifest.json` dosyasındaki SHA256, sayfa ve satır sayılarını karşılaştır. Kaynak modüllerini `node build.cjs` ile derle. Aktarım araçları JSON üretir, otomatik yayımlamaz. PDF tablolarındaki özel koşulların yönlendirdiği ek kılavuz metinleri bu pakette yok.

Test: `for f in tests/*.cjs; do node "$f" index.html || exit; done`; tarayıcı testleri Python Playwright/Chromium ile, PDF sentetik testleri `python tests/import_osym_test.py`. Ayrıntı TEST_REPORT_V0.3.7.md. Fiziksel Android ve gerçek origin depolama henüz doğrulanmadı.

Tercih Stüdyosu: 2026/1 için öğrenim alan/dal kodu eşleşmesi, ayrı gerçek KPSS puanı ve geçmiş taban puan farkı, 30 sıralı tercih provası, üç kadro karşılaştırması, profil bazlı yerel kayıt. Ek koşulların tamamı denetlenmez; mezuniyet eşleşmesi iki dönemin ayrı sözlüğüyle hesaplanır; tercih listesi 2026/1 ile sınırlıdır. `node tests/studio.cjs index.html` ve `python tests/studio_browser.py index.html`.

Atama analizi: 81 ilde kadro, kontenjan ve taban puan haritası; dönem/unvan seçimi, şehir özeti, filtreli listeye geçiş ve ek şart kodu filtresi. 2025/1 tam sonuç arşivi; dönem karşılaştırması aynı kadronun trendi değildir. `node tests/analysis.cjs index.html` ve `python tests/analysis_browser.py index.html`.

V0.2.8: Çember ve daire, hareket problemleri, büyük harflerin kullanımı. 18 yeni özgün soru ve 9 mikro ders/kart. TEST_REPORT_V0.2.8.md. V0.2.9: 2025/1 tam sonuç arşivi ve 81 il analiz entegrasyonu. V0.3.0: 2025/1 tercih tabloları ve nitelik sözlükleri işlendi.

2025/1 yeniden aktarım: `python tools/extract_osym_2025.py PDF_KLASORU CIKTI_KLASORU` (Poppler pdftotext ve PyMuPDF). Çıktıları `tools/osym-2025-1-manifest.json` ile doğrula; JS dosyalarını src altına inceleyerek taşı. `node tests/history.cjs index.html` ve `python tests/history_browser.py index.html`.

2025/1 kılavuz aktarımı: `python tools/extract_guides_2025.py KILAVUZ_PDF_KLASORU guides.json` ve `python tools/merge_guides_2025.py guides.json src tools/osym-2025-1-guides-manifest.json`. Yedi PDF; önce sonuç modülleri mevcut olmalı. Dönem bazlı kod açıklamaları; karşılaştırma iki dönemde, tercih provası yalnız 2026/1.

V0.3.1: Paragrafta anlam, Mudanya ve Lozan, iklim tipleri ve yağış rejimi. 18 normal + 10 ayrı deneme sorusu, iki yeni mini branş denemesi. Paragraf metni öğrenme, klasik, deneme ve yanlış tekrar ekranlarına bağlandı. 323 mantık, 211 Chromium ve 4 sentetik PDF kontrolü; 538 kontrol. Kaynaklar ayrı ekranda; yeni harici görsel asset yok. Fiziksel Android doğrulaması açık.

V0.3.2: Paragrafın yapısı, akarsular ve havzalar, temel haklar. 18 klasik (6 yeni uzun paragraf), 20 deneme sorusu, iki 10 soruluk branş mini denemesi. Lisanslı 81 il geometrisi ders görselinde tekrar kullanıldı; yeni şemalar özgün. 365 VM, 222 Chromium, 4 sentetik PDF kontrolü; 591 kontrol. Android ve gerçek origin depolama açık.


V0.3.3: 28 konu, 84 mikro ders/kart, 168 klasik + 12 interaktif + 51 ayrı deneme sorusu (231), 7 mini deneme. Yeni tarih konuları ve gerçek 2025/1 ÖSYM arşivinden türetilen grafik/tablo soruları. 20/20 yüklenen PDF dosya özeti yeniden eşleşti. 394 VM + 234 Chromium + 4 sentetik PDF = 632/632. Kaynak denetimi ve sınırlar: TEST_REPORT_V0.3.3.md.

V0.3.4: 28 konu resmî kaynak kaydı, 84 mikro ders metni gözden geçirme, 11 ifade iyileştirmesi. 640 kontrol. Yeni kaynak kuralı: OFFICIAL_SOURCE_POLICY.md. Denetim: TEST_REPORT_V0.3.4.md ve tools/source-audit-034.json.

# V0.3.5 — 2026-12-02

- ÖSYM 2026 Ön Lisans kılavuzu basılı s.30 ve Lisans kılavuzu basılı s.34 Tablo 1 görsel olarak karşılaştırıldı. GY-GK alt başlık ve yaklaşık ağırlıkları aynı. Ortaöğretim kılavuzu PDF erişim hatası; genel başlıklar ÖSYM duyurusundan, ayrıntı teyidi açık. 13 başlık, 28 mevcut konu ile yerel eşleştirme; 7 kısmi, 6 boş. Ayrıntılı ünite önerileri Memurium planı, ÖSYM listesi değil. Kaynak bağlantıları merkezi Kaynaklar ekranında.
- 231 soru kimliği yapısal olarak kontrol edildi. 93 soru hesap/formül/tablo yöntemiyle (birinde tarih farkı hesabı, tarihler ayrı teyit bekliyor), 22 TDK kuralı, 17 özgün paragraf metni üzerinden karşılaştırıldı; 99 soru yalnız konu referansı düzeyinde. Bu editoryal kontroller öğretmen veya uzman onayı değil. `tools/question-audit-035.json` madde durumları. ca04 ve ps03 soru kökü düzeltildi, cl03 ve cl04 çeldiricileri yenilendi. Yeni soru yok. 2.497 kadro ve 28 konu korundu.
- 531 Node VM, 245 Chromium DOM/tıklama ve 4 sentetik PDF kontrolü: 780 başarılı kontrol. Tam eski Chromium paketi ilk V0.3.5 derlemesinde geçti; ikinci kılavuz bağlantısı ve etiket değişikliği sonrası yeni kapsam tarayıcı testi ve 129 yeni Node kontrolü tekrar geçti. Fiziksel Android, gerçek origin depolama ve uzman denetimi yok. Chromium localStorage mock. Yeni asset yok.
- Üretim yayını yok; kaynak kalite kuralı önceki sürümler için de geçerli. Yeni genel kültür dersleri ve eksiksiz müfredat henüz hazır değil.


V0.3.6: 31 konu, 93 mikro ders/kart, 186 klasik + 12 interaktif + 51 deneme = 249 soru. Nüfus/göç, ekonomik sektörler ve idarenin kuruluşu. Ayrıntılı soru denetimi `tools/question-audit-036.json`; 75 eski soru ayrıntılı kaynak denetimi bekliyor. `node tests/extension036.cjs index.html` ve `python tests/extension036_browser.py index.html`.

V0.3.7: Hukuk başlangıcı ve savaş sonrası Türkiye (BM/NATO). 12 yeni özgün soru, 6 mikro ders/kart. 26 eski anayasa sorusunun cevap dayanağı AYM Temel Metinler 2025 metniyle karşılaştırıldı. 49 eski soru ayrıntılı teyit bekliyor. `tools/question-audit-037.json`; 593 Node VM + 269 Chromium + 4 sentetik PDF = 866 kontrol.

V0.3.8: Genel kültür çalışma kategorisi, KTB Dünya Miras Listesi kaynaklı 1 konu ve 6 özgün soru. 13/13 kapsam başlığı kısmen içerikli; tam müfredat değil. 30 eski soru resmî kaynakla karşılaştırıldı; 19 teyit bekliyor. 884 kontrol, TEST_REPORT_V0.3.8.md.

## V0.3.9 — 2026-12-02

- 40 konu, 120 mikro ders/kart, 240 klasik + 12 interaktif + 51 deneme sorusu = 303. Altı konu, 36 özgün soru eklendi.
- Beş eski soru için cevap dayanağı yeniden karşılaştırıldı; 14 eski soru ayrıntılı teyit bekliyor. Uzman incelemesi yok. ETKB verileri 2025 üretimi ve Ekim 2026 kurulu gücü olarak ayrı işlenir.
- 13 kapsam başlığı kısmen içerikli; tam müfredat değil. 2.497 kadro ve karar dosyaları değişmedi.
- Derlenmiş HTML JavaScript sahte DOM/depolama ile çalıştırıldı; veri bütünlüğü kontrolü başarılı. Tam Node/Chromium regresyonu ve fiziksel Android/ APK çalıştırılmadı.


## V0.4.0 — 2026-12-02

- 46 konu, 138 mikro ders/kart, 276 klasik + 12 interaktif + 63 deneme = 351 özgün soru. Altı konu, 36 klasik ve 12 bağımsız deneme sorusu; 9 mini deneme. Yeni tarih ve ekonomi mini sınavları 8'er dakika (editoryal seçim).
- Önceki 14 açık soruya TBMM, MEB, Tarım ve Orman Bakanlığı, TTK, VGM ve valilik referansları eklendi; eski 231 sorunun ilk kaynak/cevap incelemesi tamamlandı. Uzman incelemesi yok; referans eşlemesi uzman onayı değildir.
- 13 kapsam başlığı kısmen içerikli, 2.497 gerçek kadro ve karar dosyaları korunur. Tam müfredat veya tam KPSS denemesi değildir.
- HTML JavaScript sahte DOM/depolama ile yürütüldü; benzersiz kimlik, seçenek, konu, kaynak, kart, deneme bağlantısı kontrolleri başarılı. Tam Node/Chromium ve fiziksel Android testleri çalıştırılmadı.


## V0.4.1 — 2026-12-02

- 53 konu, 159 mikro ders/kart, 318 klasik + 12 interaktif + 83 deneme = 413 soru. 7 yeni konu, 42 klasik ve 20 ayrı deneme sorusu. 11 mini deneme; yeni Türkçe 14 dakika ve matematik 16 dakika (editoryal süre seçimi).
- Yavuz, Kanuni, ovalar/platolar, cümlede anlam, sözel mantık, kümeler, köklü sayılar. Yedi görsel özet, 21 açılır kendini dene alıştırması. SVG Venn diyagramı özgün; harici asset yok. Alıştırmalar puanlanan yeni laboratuvar değildir.
- Eski 351 sorunun denetim durumu korunur. 11 yeni cümlede anlam sorusunun konu referansı mevcut; bağımsız dil uzmanı denetimi açık. 13 kapsam başlığı kısmi, tam müfredat değil. 2.497 kadro ve karar arşivi değişmedi.
- JavaScript sahte DOM/depolama ile çalıştırıldı; içerik, kaynak, görsel üretimi, deneme bağlantıları ve tam doğru neti kontrol edildi. Gerçek Chromium, fiziksel Android ve APK çalıştırılmadı.


## V0.4.2 — 2026-12-02

- 62 konu, 186 mikro ders/kart, 372 klasik + 12 interaktif + 119 deneme = 503 soru. 9 yeni konu, 54 klasik ve 36 ayrı deneme sorusu. 15 mini/branş denemesi. Yeni denemeler 8/8/12/8 soruludur; süreler 12/12/18/12 dakika (editoryal seçim).
- Yeni İş ve havuz atölyesi: altı puanlanabilir görev, ilk deneme geri bildirimi ve profil bazlı tekil tamamlama kaydı. Banka sayısına eklenmez; 8 laboratuvar, toplam 26 görev.
- Önceki 11 Türkçe konu referansı açık tutuldu; 20 yeni dil bilgisi sorusu da uzman denetimi bekler. Konu kaynakları MEB; anayasa AYM m.75–89, 101, 104, 116. 13 kapsam başlığı kısmi. 2.497 gerçek kadro korunur.
- JavaScript sahte DOM/depolama ile çalıştırıldı; soru kimliği, seçenek, kaynak, kapsam, deneme netleri ve laboratuvar tekrar/yanlış/başarı kontrolü geçti. Gerçek Chromium, Android ve APK testi yok.


## V0.4.3 — 2026-12-02

- 68 konu, 204 kart, 408 klasik + 20 interaktif + 239 deneme = 667 soru. 36 klasik, 8 interaktif ve 120 bağımsız tam deneme sorusu eklendi. 16 deneme, 8 laboratuvar. 2.497 gerçek atama kaydı korundu.
- İlk tam KPSS GY-GK denemesi: 120 soru, 130 dakika; 30 Türkçe, 30 matematik, 27 tarih, 18 coğrafya, 9 vatandaşlık, 6 genel kültür. Dağılım editoryal; ÖSYM sorusu ya da resmi puan değildir. 11 özgün okuma metni. Resmî süre kaynağı: https://www.osym.gov.tr/2026-kpss-ortaogretim-pazar-gunu-yapilacak
- Sınav oturumu, 120. soruya geçiş, işaretleme, kaydetme şeması, süre sonu ve net kontrolü (100 doğru, 12 yanlış, 8 boş = 97 net) JS uyumluluk katmanında doğrulandı. Tam doğru 120 net.
- MEB konu kaynakları ve AYM anayasa metni kullanıldı. Yeni deneme sorularında konu referansı, metin, hesap ve madde dayanağı ayrıştırıldı. Uzman incelemesi yapılmadı. Tam müfredat değil.
- Gerçek Chromium, Android ve APK testi yok. Tam regresyon henüz açık.


## V0.4.4 — 2026-12-02 · Kaynak denetimi ve soru kalitesi

- Soru bankası 667, 68 konu, 204 kart, 16 deneme, 8 laboratuvar ve 2.497 gerçek atama kaydı korunur. Yeni soru eklenmedi.
- 108 açık sorudan 66'sı MEB'in kural ve örnekleri, TDK yazım kuralları ve Dışişleri Bakanlığının tarihsel açıklamasıyla yeniden değerlendirildi. 42 soru yalnız konu referansı düzeyinde kaldı. Uzman incelemesi yapılmadı.
- Denetlenen soruların kaynak bağlantıları uygulama verisinde güncellendi; ilgili konu kaynaklarına eklendi. Tam denemenin full043017 soru kökü, yalnızca ilk harf yerine yazımın tamamını değerlendirecek biçimde netleştirildi. Önceki soru kimlikleri ve kullanıcı ilerleme şeması korunur.
- MEB kaynaklarının PDF sayfaları ve HTML ders materyalleri kullanıldı. Kaynak eşlemesi özgün soru cevabının uzman onayı değildir.
- JS uyumluluk ortamında 667 benzersiz soru, 66 yeni kaynak kaydı, 68 konu kaydı, 204 kart, 16 deneme ve tam denemede 120 net doğrulandı. Gerçek tarayıcı, fiziksel Android ve APK testi yok.



## V0.5.1

- 1.200 soru (+165), 90 konu (+6), 270 kart (+18), 19 deneme (4 tam, 15 mini/branş), 11 mevcut laboratuvar, 2.497 atama kaydı.
- 45 yeni klasik çalışma sorusu, 120 bağımsız deneme sorusu. Altı konu: sayma, permütasyon, kombinasyon, olasılık, ortalama/ortanca/açıklık, çokgenler. Konu kapsamı editoryal; tam KPSS müfredatı iddiası yok.
- Dördüncü tam deneme 120 soru, 130 dk, 30 Türkçe/30 matematik/27 tarih/18 coğrafya/9 vatandaşlık/6 genel kültür. Özgün editoryal sınav; ÖSYM sınavı veya gerçek puanı değildir.
- 12 soru yeniden düzenlendi; eski soru kimlikleri ve doğru seçenek konumları korunmuştur. Soru metinleri değiştiği için eski oturumlarda metin birebir aynı kalmaz; tarihsel soru arşivleme henüz yok.
- 719.400 soru çifti: Türkçe normalizasyonu, pasaj+kök, Jaccard >=0.75, en az 5 benzersiz sözcük. Son taramada 0 uyarı, 0 birebir normalize tekrar. Anlamsal özgünlük, çeldirici kalitesi ve pedagojik geçerlik ölçülmedi.
- 479 eksik zorluk etiketi geçici heuristikle dolduruldu; gerçek kullanıcı verisi/uzman kalibrasyonu yok. Son dağılım 653 kolay, 396 orta, 151 zor. Yeni konular ve deneme seviyeleri editoryal tahmindir. Denge ve ayrıntılı zorluk değerlendirmesi açık.
- 27 maddeye yeni resmî dayanak; önceki 93 açık maddeden 14 kapandı, 79 kaldı. Yeni sorulardan 60 konu referansı düzeyinde; toplam 139 açık. 1061/1200 defterde madde düzeyinde işaretlenmiş, uzman onayı değil. Uygulama sourceStatus alanında 144 topic-reference kaydı; eski rapor ile çalışma zamanı etiketi arasında 5 fark açık. AYM ana sayfanın tam metni açılamadı; erişilebilen resmi indeks metinleri ve karar alıntıları kullanıldı.

Derleme: `node build.cjs`; bağımlılıksız denetim: `node tools/offline-verify.cjs`. Ayrıntı TEST_REPORT_V0.5.1.md ve DNS_OFFLINE_POLICY.md.

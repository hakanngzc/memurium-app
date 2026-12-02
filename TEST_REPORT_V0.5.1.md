# Memurium V0.5.1 — 2026-12-02
## İçerik ve kalite
- 1.200 soru (+165), 90 konu (+6), 270 kart (+18), 19 deneme (4 tam, 15 mini/branş), 11 mevcut laboratuvar, 2.497 atama kaydı.
- 45 yeni klasik çalışma sorusu, 120 bağımsız deneme sorusu. Altı konu: sayma, permütasyon, kombinasyon, olasılık, ortalama/ortanca/açıklık, çokgenler. Konu kapsamı editoryal; tam KPSS müfredatı iddiası yok.
- Dördüncü tam deneme 120 soru, 130 dk, 30 Türkçe/30 matematik/27 tarih/18 coğrafya/9 vatandaşlık/6 genel kültür. Özgün editoryal sınav; ÖSYM sınavı veya gerçek puanı değildir.
- 12 soru yeniden düzenlendi; eski soru kimlikleri ve doğru seçenek konumları korunmuştur. Soru metinleri değiştiği için eski oturumlarda metin birebir aynı kalmaz; tarihsel soru arşivleme henüz yok.
- 719.400 soru çifti: Türkçe normalizasyonu, pasaj+kök, Jaccard >=0.75, en az 5 benzersiz sözcük. Son taramada 0 uyarı, 0 birebir normalize tekrar. Anlamsal özgünlük, çeldirici kalitesi ve pedagojik geçerlik ölçülmedi.
- 479 eksik zorluk etiketi geçici heuristikle dolduruldu; gerçek kullanıcı verisi/uzman kalibrasyonu yok. Son dağılım 653 kolay, 396 orta, 151 zor. Yeni konular ve deneme seviyeleri editoryal tahmindir. Denge ve ayrıntılı zorluk değerlendirmesi açık.
- 27 maddeye yeni resmî dayanak; önceki 93 açık maddeden 14 kapandı, 79 kaldı. Yeni sorulardan 60 konu referansı düzeyinde; toplam 139 açık. 1061/1200 defterde madde düzeyinde işaretlenmiş, uzman onayı değil. Uygulama sourceStatus alanında 144 topic-reference kaydı; eski rapor ile çalışma zamanı etiketi arasında 5 fark açık. AYM ana sayfanın tam metni açılamadı; erişilebilen resmi indeks metinleri ve karar alıntıları kullanıldı.
## Test
- Son HTML'nin script'i V8 işlev ortamında sahte DOM/depolama ile yürütüldü: 1877 başarılı yapısal ve mantıksal kontrol. 19 denemede tam doğru, boş, yanlış; 4 tam denemede karma 97 net ve bölüm puanı. Soru seçenekleri, konu referansları, 1200 benzersiz ID, 90 kaynak kaydı, 270 kart, 2497 kadro kontrol edildi.
- GitHub'dan yeniden okunan HTML blob bae7403b8d2103fcf24ba369c3e8b9c1014388d6; extension051.js, exam051.js ve review051.js içerikleri HTML içinde birebir eşleşti.
- tools/offline-verify.cjs Node standard-library test ve deterministik derleme karşılaştırması için eklendi. V8'de aynı veri/mantık testi yürütüldü; Node üzerinde tam dosya sistemi derlemesi, önceki tüm test paketi, gerçek Chromium ve Android testleri yürütülmedi.
- .github/workflows/offline-html.yml eklendi; GitHub Actions çalıştırması henüz görülmedi, artefakt oluştuğu doğrulanmadı. Yerelde Node 22 ve Chromium bulunuyor ancak repo dosyaları yerel diske indirilemedi. Android SDK/Gradle doğrulanmadı; APK üretilmedi.
## DNS ve teslimat
- Yerel github.com çözümlemesi başarısız; yetkili GitHub bağlantısından kaynak ve HTML aktarımları doğrulandı. DNS_OFFLINE_POLICY.md ve MASTER_PROMPT.md güncellendi. İşletim sistemi DNS ayarları değişmedi, gelecekte ağ hatası olmayacağı garanti değildir.
- Main dalı değiştirilmedi, production yayını yapılmadı.

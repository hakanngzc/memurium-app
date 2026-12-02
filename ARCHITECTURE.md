# Teknik mimari — planlama taslağı

HTML5/CSS/JS/Capacitor; modüler Clean Architecture/katmanlı sistem; JS/TS nihai seçim araştırma; profesyonel durum/bağımsız veri; uygun yerel DB, çevrimiçi DB araştırma, karma sunucu maliyet/performans; ücretsiz başlangıç, Firebase Authentication; API ihtiyaca göre; soru/ders yerel, uygun paket biçimleri, otomatik/manüel paket; temel görsel yerel ek koleksiyon bulut; normal API/gerçek zamanlı ihtiyaca göre; ulusal sınav bağımsız ölçeklenebilir; sınav/XP sunucu doğrulama; AI güvenli sunucu (21 güncel); atama/ilan sunucu zamanlama/doğrulama kuyruğu; RevenueCat/Google Play Billing, AdMob, yerel+sunucu bildirim; özel GitHub, main/development/özellik dalları, SemVer, Actions test/Android derleme, dev/test/prod; mimari/API/modül belge; lisans/güvenlik/performans kontrolü, özgün+lisanslı asset; modül modül test, ilk tarayıcı önizleme; doğrudan development, test sonra main; engelde kök neden/alternatif/kanıt; önemli sürümler/geçmiş; master/karar/şartname/test/geçmiş; sınırsız artımlı geliştirme.

## Önerilen katmanlar (henüz kodlanmadı)
- presentation: ekran, tema, Foksi, navigasyon, erişilebilirlik
- application: kullanım senaryoları, durum yönetimi
- domain: soru, ders, deneme, öğrenme, hesap, kariyer, ekonomi kuralları
- data: yerel içerik/veritabanı, sürümlü paket, sync, API adaptörleri
- backend: hesap yetki, kota, XP, sınav, ödeme, yönetici, AI proxy, veri aktarım

Kesin DB, JS/TS, bulut ve API teknolojisi araştırma sonrası seçilir. Firebase Authentication, RevenueCat + Play Billing, AdMob kararları var; bağlantı kurulmadı. Güvenli AI proxy, offline kota ve ödeme yetkisi, sunucu doğrulaması, tek cihaz oturumu, içerik güncellemesi ve veri silme için güvenlik tasarımı gerekli. Gizli anahtarlar depoya konmaz. Ücretsiz planların 1000 eşzamanlı sınav hedefini karşılaması henüz doğrulanmadı. Android 12+, telefon/tablet, dikey/yatay, cihaz uyarlamalı 30/60/120 FPS hedefi. Gerçek ölçüm yok.

## V0.1.0 uygulama iskeleti

Geçici bağımsız index.html: CSS, SVG, durum yönetimi, yerel depolama, ekran üretimi ve olay yönetimi tek dosyada. Bu bir tarayıcı prototipi; planlanan modüler mimari ve Capacitor henüz uygulanmadı. Parola ve telefon bilgileri saklanmaz veya gönderilmez. Misafir profil verisi localStorage'da; bu üretim güvenlik/DB mimarisi değildir.

## V0.1.1
Ortak SVG rig ve CSS animasyonları tek HTML içinde; fiziksel modüler kaynak ayrımı açık.

## V0.1.2 fiziksel kaynak ayrımı
src/state.js (durum ve profil), components.js (Foksi/UI), onboarding.js, dashboard.js, controller.js (olaylar); styles.css ve shell.html. build.cjs sıralı birleştirme ile bağımsız index.html üretir. Henüz katmanlı üretim mimarisi veya Capacitor entegrasyonu yok.

## V0.1.3 eğitim katmanı
content.js statik sürümlü içerik, education.js öğrenme ve soru akışları, state.js ile temizlenen profil bazlı activity olayları. Yerel kota, XP ve saat güvenilir sunucu doğrulaması değildir. Klasik birleştirme ile yedi modül.

## V0.1.4
expansion.js çok dersli içerik; classic.js filtreler ve klasik test oturum yönetimi; education.js öğrenme modu ve faaliyet kaydı. Klasik oturum bellekte, yerel istemci kota/XP sunucu yetkilendirmesi değildir.

## V0.1.5
extension015.js yeni eğitim içeriği; library.js profil bazlı not ve kart yönetimi, state.js temizleme ve migrasyon. Yerel veri üretim DB/sunucu yetkilendirmesi değildir.

## V0.1.6
exam-content.js bağımsız sınav veri kümesi, exam.js mutlak zamanlı oturum ve analiz. examState yerel profil bazlı aktif oturum/geçmiş; normal soru bankası ve kota ayrıdır. Sunucu yetkisi veya güvenilir saat yok.

## V0.1.7
extension017.js yeni eğitim içeriği, coach.js yerel süre ve standart görev/rapor motoru, state.js coach kaydı ve migrasyon. Cihaz saatine bağlı tek aktif sayaç ve profil bazlı geçmiş. Üretim sunucu yetkisi veya AI bağlantısı yok.

## V0.1.8
lab.js geçici etkileşim durumu ve saf hesap fonksiyonları, extension018.js eğitim veri modülü. Controller range input ve laboratuvar navigasyonu. Yerel deneyler kalıcı eğitim olayları oluşturmaz. 17 modül.

## V0.1.9
extension019.js eğitim verisi; lab-humanities.js çevrimdışı harita ve etkileşimli alıştırmalar; lab.js ortak yönlendirme. Oturum bellekte, ortak soru bankası ve XP/kota ayrı. 19 sıralı kaynak modülü.

## V0.2.0
map-asset.js hazır SVG'den adapte edilmiş 81 il geometrisi; map-view.js etkileşim; sources.js merkezi kaynakça ve MIT lisans metni. 22 sıralı JS modülü.

## V0.2.1
review.js ayrı tekrar durumu ve planı, lab-progress.js tekil profil görev kayıtları, extension021.js mutlak değer verisi. 25 sıralı JS modülü. İlk çözüm ve tekrar ayrı; cihaz tarihi ve yerel kayıt güvenilir sunucu mekanizması değildir.

## V0.2.2
extension022.js alan/çevre; interactive.js dört ortak soru türü ve profil bazlı tekrar. İlk çözüm eğitim/koç istatistiklerine birleşir; klasik/deneme şemaları korunur.

## V0.2.3
career-data.js kaynaklı tarihî arşiv, career.js filtreler ve profil bazlı yerel favoriler; state.js normalizasyonu; merkezi kaynakça. Otomatik PDF aktarımı ve canlı sunucu yok.

## V0.2.4
Yerel Python/pdfplumber PDF grid okuyucusu ayrı geliştirici aracı; doğrulama ve inceleme JSON'u. Otomatik yayın yok; ham PDF ile doğrulama zorunlu.

## V0.2.5
career-data.js sözlükler ve tarihî kaynaklar; career-rows, career-codes, career-areas modülleri ile çevrimdışı veri; career-archive.js birleştirir. Null puan boş kadro içindir. Alan eşleme veri olarak saklanır, uygunluk hesabı yapılmaz. 55 sıralı JS modülü.

## V0.2.6
studio.js alan/dal kodu eşleşmesi, gerçek puan farkı, tercih ve karşılaştırma listeleri; state.js profil bazlı yerel studio kayıtları. ÖSYM'ye gönderim yok.

V0.2.7: career-analysis.js, 81 il ortak vektör haritası ve seçili arşiv grubu istatistiği.

V0.2.8: extension028.js mevcut eğitim ve kart motoruna 3 konu / 18 soru ekler, 58 sıralı JS modülü. Merkezi kaynakça korunur.

## V0.2.9
Sözlük kodlu 2025/1 tarihî sonuç parçaları, dönem+kod benzersiz anahtarı, Poppler ve PyMuPDF ile bağımsız doğrulama. 69 JS modülü; 2025/1 nitelik kodları bilinmiyor.

V0.3.0: 102 sıralı JS modülü; career-guide25 serisi dönem bazlı nitelik ve alan/dal verisi, career-archive birleştirme, dönem bazlı seçim. 2026/1 tercih provası ayrı tutulur.

V0.3.1: extension031.js konu ve paragraf verisi, questionPassage ortak güvenli metin gösterimi; exam031.js ayrı deneme içerikleri. Eğitim, klasik test, deneme ve tekrar renderer ortak okuma kartını kullanır.

## V0.3.2
extension032.js: konu verileri, özgün paragraf ve ders görselleri; exam032.js: iki bağımsız branş mini denemesi. Mevcut ortak 81 il geometrisi salt görsel ders amacıyla kullanılır. Sıralı modül birleştirme ve merkezi kaynakça korunur.

## V0.3.3
extension033.js gerçek arşivden grafik/tablo hesaplaması ve iki tarih konusu; exam033.js yeni bağımsız mini deneme. questionPassage ortak renderer grafik ile özgün alıştırma metnini ayrıştırır. Merkezi Kaynaklar ek referansları gösterir. 108 sıralı JS modülü; eski kadro veri modülleri değişmedi.

V0.3.4: source-policy.js konu kimliği bazlı resmî kaynak kayıtları ve doğrulama; sources.js merkezi kaynakça. Resmî kaynak alan adı kontrolü içerik doğruluğu garantisi değildir.

V0.3.5: scope035.js, resmi 2026 önlisans/lisans GY-GK kapsam tablosu ve yerel konu bağlantıları. 110 sıralı JS modülü. Madde bazlı denetim kaydı tools/question-audit-035.json.

V0.3.6: extension036.js üç konu ve 18 soru, resmî kaynak kayıtları source-policy.js, scope035.js kapsam bağlantıları. Madde bazlı denetim araçları altında saklanır.

V0.3.7: extension037.js, MEB/AYM/MFA kaynakları ve kapsam eşleştirmesi; kaynak politikası korunur.

V0.3.8: extension038.js, altıncı çalışma kategorisi, KTB resmî kaynak kaydı. Önceki deneme dağılımı değişmedi.

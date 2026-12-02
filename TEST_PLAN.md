# Test ve kalite planı

Profesyonel tüm sistem QA; tüm test edilebilir modüller birim, bağlı sistem entegrasyon, bütün kullanıcı akış E2E; manuel/otomatik görsel, telefon/tablet, Chrome/WebView ve gerekli tarayıcılar, emülatör/farklı gerçek cihaz; kritik iş mantığı %100 kapsam hedefi, diğer yüksek; soru cevap/çözüm/özgünlük/kazanım/çeldirici; matematik bağımsız çözüm/işlem/seçenek; tarih/coğrafya bilgi/tarih/konum/kaynak; vatandaşlık güncel mevzuat; ders bilgi/pedagoji/kaynak/kapsam; deneme motor/dağılım/süre/net/sonuç simülasyon; atama tüm kaynak/bütünlük; hesap/cihaz/oturum/veri; ödeme satın alma/yenileme/iptal/iade/yetki; reklam gösterim/sıklık/ödül/başarısızlık; offline kesinti/veri/sync; AI örnek doğruluk/güvenlik/kota/maliyet/bağlantı; 1000+ yük/stres; güvenlik tarama/yetki/saldırı senaryoları; admin güvenlik; yedek/geri yükleme/bozuk veri/kesinti; eski sürüm veri kayıpsız geçiş; pil/RAM karşılaştırma; kritik/yüksek/orta/düşük/görsel hata; kritik modül yayın durur; işlev/entegrasyon/tasarım/kalite tamamlanma kriteri; kaynak+önizleme+rapor+eksikler teslim; kayıt/ölçüm/görüntü kanıt; sahte veri sadece etiketli test; kapalı/açık beta; ekran görüntülü hata formu; regresyon; kritik/yüksek hata yok ve zorunlu kriterler sağlanırsa yayın; doğrulanmamış tamamlanmış sayılmaz.

## Kabul kapısı
- Kritik ve yüksek öncelikli açık hata yok.
- Birim, entegrasyon, E2E, görsel, erişilebilirlik, gerçek cihaz ve emülatör test kanıtları; ilgili modüllerde regresyon.
- Kritik iş mantığı %100 kapsam hedefi, kapsam tek başına doğruluk kanıtı değildir.
- 1000 ve üzeri eşzamanlı yük/stres, ölçülmüş cihaz performansı, gerçek veri doğrulaması.
- Her teslimatta test komutu/ortam/çıktı, gerçekleştirilemeyen testler ve nedenleri.

Durum: henüz uygulama veya test çalıştırılmadı. Bu belge test planıdır, test raporu değildir.

## V0.1.0 gerçekleşen test

`node tests/prototype.cjs index.html` — Node 22; 19/19 VM kontrolü. HTML dosyası içindeki JavaScript ayrıca `node --check` ile doğrulandı. DOM ve depolama mock; tarayıcı E2E değil. Chromium dosya/test origin erişimini yönetici politikası engelledi. Android, performans, erişilebilirlik ve görsel testler yapılmadı. Üretim kabul kapısı açık.

## V0.1.1

19/19 Node VM ve 12/12 Chromium DOM. Ayrıntı TEST_REPORT_V0.1.1.md.

## V0.1.2
19/19 Node VM + 12/12 Chromium regresyon + 10/10 Chromium profil testi. Gerçek origin depolaması mock. Ayrıntı TEST_REPORT_V0.1.2.md.

## V0.1.3
46/46 Node VM ve 34/34 Chromium DOM. Ayrıntı TEST_REPORT_V0.1.3.md. Üretim kabul kapısı açık.

## V0.1.4
69/69 Node VM ve 46/46 Chromium DOM/tıklama. TEST_REPORT_V0.1.4.md; üretim kabul kapısı açık.

## V0.1.5
106/106 Node VM, 59/59 Chromium; toplam 165/165. Ayrıntı TEST_REPORT_V0.1.5.md. Üretim kabul kapısı açık.

## V0.1.6
131/131 Node VM, 73/73 Chromium DOM/tıklama; TEST_REPORT_V0.1.6.md. Gerçek origin/cihaz testleri açık.

## V0.1.7
151/151 Node VM ve 88/88 Chromium DOM. Ayrıntı TEST_REPORT_V0.1.7.md. Üretim kabul kapısı açık.

## V0.1.8
166/166 Node VM + 102/102 Chromium. TEST_REPORT_V0.1.8.md. Üretim kabul kapısı açık.

## V0.1.9
178/178 VM, 114/114 Chromium DOM; TEST_REPORT_V0.1.9.md. Üretim kabul kapısı açık.

## V0.2.0
186/186 VM, 126/126 Chromium; TEST_REPORT_V0.2.0.md. Üretim kabul kapısı açık.

## V0.2.1
206/206 Node VM, 137/137 Chromium DOM; TEST_REPORT_V0.2.1.md. Gerçek origin ve cihaz kabulü açık.

## V0.2.2
232/232 Node VM, 150/150 Chromium DOM/tıklama. Ayrıntı TEST_REPORT_V0.2.2.md. Üretim kabul kapısı açık.

## V0.2.3
241/241 Node VM, 163/163 Chromium DOM. Atanma verisi kısmi; tüm satırların bağımsız denetimi ve cihaz testleri açık. TEST_REPORT_V0.2.3.md.

## V0.2.4
242 Node VM, 163 Chromium, 4 sentetik PDF. Gerçek PDF ve Android kabul kapıları açık.

## V0.2.5
244 Node VM + 163 Chromium + 4 sentetik PDF, toplam 411 başarılı kontrol. 10 gerçek PDF, 98 sayfa, kod/puan/kota eşleştirme denetimi. Üretim kabul kapısı açık.

## V0.2.6
255 VM + 175 Chromium + 4 sentetik PDF. Yerel testler; gerçek origin/Android açık.

V0.2.7: 451/451; TEST_REPORT_V0.2.7.md.

V0.2.8: 479 kontrol; TEST_REPORT_V0.2.8.md. Fiziksel Android, gerçek origin, performans ve kapsamlı erişilebilirlik açık.

## V0.2.9
288/288 Node VM, 200/200 Chromium DOM, 4/4 sentetik PDF. Gerçek PDF sayfa doğrulaması ayrı. TEST_REPORT_V0.2.9.md.

V0.3.0: 497/497; TEST_REPORT_V0.3.0.md. Üretim kabul kapısı açık.

V0.3.1: 323/323 Node, 211/211 Chromium, 4/4 sentetik PDF. TEST_REPORT_V0.3.1.md; üretim kabul kapısı açık.

## V0.3.2
365/365 Node VM, 222/222 Chromium, 4/4 sentetik PDF. TEST_REPORT_V0.3.2.md.

## V0.3.3
394/394 VM, 234/234 Chromium, 4/4 sentetik PDF. 20 kaynak dosyası SHA256 karşılaştırması ayrı veri kontrolüdür. Uzman denetimi ve üretim kabul kapısı açık. TEST_REPORT_V0.3.3.md.

V0.3.4: 402 VM + 234 Chromium + 4 PDF = 640/640. Resmî kaynak kayıt testi: node tests/source_policy.cjs index.html. Madde bazında doğrulama ve Android açık.

V0.3.5: tests/audit035.cjs, tests/editorial035.cjs ve tests/scope035_browser.py; 780 başarılı kontrol, uzman kabul kapısı açık. TEST_REPORT_V0.3.5.md.

## V0.3.6
553/553 VM + 258/258 Chromium + 4/4 sentetik PDF; TEST_REPORT_V0.3.6.md. Üretim kabulü açık.

V0.3.7: TEST_REPORT_V0.3.7.md; 866 başarılı kontrol, üretim kabul kapısı açık.

V0.3.8: TEST_REPORT_V0.3.8.md; 884 başarılı kontrol. Android/gerçek depolama kabul kapısı açık.

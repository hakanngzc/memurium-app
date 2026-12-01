# Değişiklik geçmişi

## 2026-12-01 — planlama arşivi
- 1–25. anketlerin bölüm bazlı özeti ve güncel öncelikler belgelendi.
- Marka: Memurium; Foksi; Memuriyete açılan kapı.
- 26. anket beklemede; kullanıcı önce GitHub yedeği istedi.
- Mimari ve test planı taslakları oluşturuldu. Uygulama kaynak kodu, görsel varlık ve APK yok; test çalıştırılmadı.

## 2026-12-01 — Anket 26 onayı
- Açılış ekranı için 14 seçimin tamamı kaydedildi; toplam 720 cevap.
- Anket 27 ilk karşılama ekranı sırada; tasarım veya kod üretimi henüz yok.

## 2026-12-01 — Açılış koreografisi ek kararı
- Foksi'nin Memurium yazısını elleriyle ve sırtıyla itmesi, rahatlama mimiği ve gülümsemesi kaydedildi.
- 27. anketin son sunulan 18 sorusu arşivlendi. Tüm anketler tıklanabilir tek seçimli biçimde sunulacak.

## 2026-12-01 — Anket 27 onayı
- Karşılama ekranı 18 cevabı kaydedildi; toplam 738 cevap.
- Anket 28 giriş, üyelik ve misafir kullanıcı sırada.

## 2026-12-01 — Anket 28 onayı
- Giriş, üyelik ve misafir kullanıcı tasarımı: 20 cevap kaydedildi; toplam 758 cevap.
- Anket 29 ilk kurulum ve hedef belirleme sırada. Üyelik entegrasyonu yapılmadı.

## 2026-12-01 — Anket 29 ve rutin anketlerin sona ermesi
- 24 sorunun 23 cevabı kaydedildi. 6. soru kararsız; toplam 781 cevap, 783 soru.
- Kullanıcı artık uzun anket istemiyor. Sonraki aşama somut prototip; rutin 30. anket yok.
- Henüz yeni uygulama kaynak kodu, görsel varlık veya APK üretilmedi.

## V0.1.0 — 2026-12-01 — ilk HTML prototipi

- development tabanı main üzerindeki 29. anket arşivine taşındı; 29 anket, 783 soru, 781 cevap, 2 kararsız alan. Karar defterleri ve anket belgeleri aynen korunur.
- index.html bağımsız, ağ bağımlılığı olmayan HTML/CSS/JS prototipidir. Foksi özgün geçici SVG, animasyon CSS taslağıdır; tam el/sırt itişi, mimik, yürüme ve nihai karakter görseli henüz doğrulanmadı.
- Tek karşılama, üyelik formları (gerçek servis yok), misafir, yedi adımlı kurulum, yerel taslak/profil, ana sayfa, beş sekme ve dört hızlı erişim.
- Takvim kaynağı: https://www.osym.gov.tr/Sayfa/SinavTakvimi/tr-TR (2026-12-01 kontrolü). 2027 KPSS A Grubu GY-GK 12.09.2027; yalnız lisans için açıkça A Grubu etiketi. Diğer gelecek sınavlar için tarih seçeneği üretilmez.
- Geçici tercihler: KPSS türleri açıklamasız kart, örnek meslek listesi (uygunluk doğrulanmaz), 19:00 sabit yerel öneri, tek HTML dosyası, localStorage. Bunlar kullanıcı tarafından yeni onaylanmış kararlar değildir.
- Node 22 sözdizimi ve 19/19 VM mantık/HTML üretimi kontrolü geçti. Gerçek Chromium E2E file:// ve test origin yönetici politikası ERR_BLOCKED_BY_ADMINISTRATOR nedeniyle engellendi. Görsel, Android, gerçek cihaz, performans ve erişilebilirlik testi yok.
- Açık: modüler mimari, nihai Foksi ve tam koreografi, gerçek Firebase Auth/SMS/Apple, profil çoklama ve hesap aktarımı, bildirim izni, gerçek içerik/atama/AI/ödeme, genel arama, karanlık tema, görsel tur, APK. Ana sayfadaki tamamlanmamış modüller etiketli. Üretim yayını yok.
- Sıradaki geliştirme: ilk akışın görsel ve animasyon kalitesi, modüler kaynak ayrımı, gerçek tarayıcı E2E, profil ve yerel veri yönetimi.

# Memurium — Ana geliştirme kuralları

Bu yeni ve bağımsız KPSS Android projesidir. Eski Memurium kodu/kararları otomatik devralınmaz. Marka Memurium, slogan Memuriyete açılan kapı, maskot Foksi. DESIGN_DECISIONS.md/json, ARCHITECTURE.md, TEST_PLAN.md ve PROJECT_STATUS.md bağlayıcı referanslardır. Karar defteri bölüm bazlı özettir; belirsizlikte kullanıcıya tıklanabilir çoktan seçmeli anket sun.

- Önce PROJECT_STATUS.md dosyasındaki güncel anket ve ekran tasarım kararları, ardından altyapı araştırması, görsel varlıklar, çalışan tarayıcı prototipi ve modüler kodlama. Anketler yeniden aktif; kullanıcı onayı olmadan kodlamaya geçme.
- Kullanıcı onaylı özgün, ferah premium tasarım, eğitim öncelikli. İlk sürüm sayı hedefi müfredat kapsamına göre; uzun vade 50.000 özgün soru ve 250 tam deneme. Uydurma atama, kaynak, test veya yayın sonucu yok.
- Modül modül geliştir, test et, çalışan sistemleri koru; doğrudan development, doğrulanmış kararlı sürüm main. SemVer; sürüm sınırı yok, kalite şartları karşılanana kadar devam. Her sürüm kaynak, çalışan önizleme, test kanıtları ve eksikleri raporlar.
- Ücretsiz altyapı önceliği, gerçek maliyet ve limit araştırması. Gerekirse düşük maliyetli alternatif değerlendir; ücretli hizmeti izinsiz başlatma. Gizli anahtar APK/repo içinde olmaz. Yetki ve sıralama/ödeme doğrulaması sunucuda. AI'ya kişisel eğitim geçmişi gönderme.
- Kaynakların lisans ve doğruluğunu incele. Canlı veride sahte kayıt yok; test verisi yalnız etiketli test ortamında. İstatistiksel tahmin garanti değildir.
- Gerçek ölçüm yapılmadan performans, APK, beta veya üretim hazır iddiası yok. Kritik/yüksek hata kalırsa yayın yok.
- Yeni onaylanan kararları depoya ekle, önceki kararları sessizce silme; tarih ve değişiklik gerekçesini CHANGELOG.md ve PROJECT_STATUS.md içine yaz.

- Kullanıcının tüm proje seçim soruları tıklanabilir tek seçimli anket ve onay düğmesi biçiminde sunulur; düz metin A/B/C/D listesi ile cevapları elle yazması istenmez. Her onaydan sonra GitHub karar arşivi güncellenir ve doğrulanır.

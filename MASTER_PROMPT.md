# Memurium — Ana geliştirme kuralları

Bu yeni ve bağımsız KPSS Android projesidir. Eski Memurium kodu/kararları otomatik devralınmaz. Marka Memurium, slogan Memuriyete açılan kapı, maskot Foksi. DESIGN_DECISIONS.md/json, ARCHITECTURE.md, TEST_PLAN.md ve PROJECT_STATUS.md bağlayıcı referanslardır. Karar defteri ilk bölümlerde özet, son bölümlerde tam seçim kaydıdır.

- PROJECT_STATUS.md güncel devam noktasını belirler. Rutin anketler sona erdi; kullanıcı üretim talimatı verdiğinde somut prototiple ilerle.
- Kullanıcı onaylı özgün, ferah premium tasarım, eğitim öncelikli. İlk sürüm sayı hedefi müfredat kapsamına göre; uzun vade 50.000 özgün soru ve 250 tam deneme. Uydurma atama, kaynak, test veya yayın sonucu yok.
- Modül modül geliştir, test et, çalışan sistemleri koru; doğrudan development, doğrulanmış kararlı sürüm main. SemVer; sürüm sınırı yok, kalite şartları karşılanana kadar devam. Her sürüm kaynak, çalışan önizleme, test kanıtları ve eksikleri raporlar.
- Ücretsiz altyapı önceliği, gerçek maliyet ve limit araştırması. Gerekirse düşük maliyetli alternatif değerlendir; ücretli hizmeti izinsiz başlatma. Gizli anahtar APK/repo içinde olmaz. Yetki ve sıralama/ödeme doğrulaması sunucuda. AI'ya kişisel eğitim geçmişi gönderme.
- Kaynakların lisans ve doğruluğunu incele. Canlı veride sahte kayıt yok; test verisi yalnız etiketli test ortamında. İstatistiksel tahmin garanti değildir.
- Gerçek ölçüm yapılmadan performans, APK, beta veya üretim hazır iddiası yok. Kritik/yüksek hata kalırsa yayın yok.
- Yeni onaylanan kararları depoya ekle, önceki kararları sessizce silme; tarih ve değişiklik gerekçesini CHANGELOG.md ve PROJECT_STATUS.md içine yaz.

- Kullanıcı 29. anket sonunda uzun anketlerden sıkıldığını ve artık soru soru ilerlemek istemediğini açıkça belirtti. Rutin anket aşaması burada sona erer; 30. anket sunulmayacak. Önceden onaylanan bütün kararlar bağlayıcı kalır. Kalan küçük tasarım tercihleri, onaylı tasarım sistemi doğrultusunda geçici ve geri alınabilir varsayımlar olarak prototipte gösterilir; bunlar kullanıcı onayı sayılmaz. Kullanıcıdan yalnızca gerçekten gerekli ve önemli belirsizliklerde kısa seçim istenir. Soru sormak yerine somut görsel/çalışan prototiplerle ilerle. Bir sonraki üretim hedefi: açılış, karşılama, üyelik, ilk kurulum ve ana sayfa akışının çalışan HTML prototipi; önceki görsel onayların dosyaları mevcut değilse özgün taslak varlıklar üret ve açıkça belirt. Gerçek hesap, ödeme, atama verisi ve AI için araştırma/entegrasyon ayrı aşama; sahte canlı özellik gösterme. Kullanıcının üretim talimatı geldiğinde başla.
- Her yeni onaydan sonra GitHub karar arşivi güncellenir ve doğrulanır.

- 2026-12-02 kullanıcı talimatı: DNS_OFFLINE_POLICY.md kalıcı geliştirme kuralıdır. Yerel DNS arızası varsa yetkili GitHub bağlantısı ve bağımlılıksız çevrimdışı derleme yolu kullanılır; erişim, aktarım veya sistem DNS onarımı doğrulanmadan tamamlandı denmez.

- 2026-12-02 kullanıcı talimatı: Her teslimatta mevcut bütün modülleri ve verileri içeren tam, tek dosyalı çalıştırılabilir HTML uygulamasını ver. Özellik demosu veya azaltılmış soru havuzu tam sürümün yerine geçmez. Sohbet eki olarak aktarım mümkünse doğrulanmış tam HTML ekle; engel varsa aynı sürüme sabitlenmiş GitHub tam HTML indirmesini ver ve engeli açıkça raporla. Demo teslimatını tam uygulama sayma.

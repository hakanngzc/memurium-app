# Memurium V0.5.2
- Karma soru seçimi artık dersler ve konular arasında dönüşümlü, grup içi sıralama karıştırılıyor. Mevcut konu/zorluk/kota filtreleri korunuyor. Bu seçim pedagojik adaptif zorluk değildir.
- V8 sahte DOM ile 9 yeni kontrol başarılı: 30 benzersiz soru, ilk 6 farklı ders, tek branşta konu çeşitliliği, filtre, boş havuz, sıfır kota, havuz tükenmesi. 581 klasik soru, toplam 1200 soru korunuyor.
- HTML GitHub üzerinden tekrar okunup doğrulandı: blob 2bfb23680043c6a7ff5b05032bf76a8924e6fe56.
- V0.5.1 Actions run 46920938181: Node deterministik kaynak derlemesi ve 1877 kontrol başarıyla çalıştı; arşiv üretildi ancak Actions artefakt depolama kotası aşıldığı için yükleme başarısız. Kullanılabilir artefakt yok. V0.5.2 tam CI henüz teyit edilmedi.
- Sohbet teslimatı için 17 gerçek banka sorusuyla bağımsız V0.5.2 karma test HTML önizlemesi oluşturuldu; 390x844 Chromium set_content ortamında öğrenme, klasik test ve sonuç ekranı geçti. file:// yerel açılış ortam politikasıyla engellendi. Önizleme tam uygulama değil; tam HTML GitHub index.html. Fiziksel Android, APK, 139 kaynak teyidi ve uzman kalibrasyonu açık.

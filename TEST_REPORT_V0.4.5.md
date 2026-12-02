# V0.4.5 — 2026-12-02

- V0.4.4 üzerine 42 soru için cevapla ilgili resmî kaynaklar eklendi; eski soru kimlikleri ve cevap anahtarları korundu.
- 14 özgün soru, iki konu, altı bilgi kartı; 681 soru, 70 konu, 210 kart, 16 deneme, 2497 atama kaydı.
- V8 mock DOM ortamında 13 yapısal kontrol çalıştırıldı: soru sayısı ve kimlikleri, konu/kart/deneme/atama sayıları, kaynak durumları, yeni soru biçimi ve tekrarları, kapsam eşlemesi ve bölüm sayısı. Başarılı.
- Node regresyon dosyası eklendi; Node test paketi, gerçek tarayıcı, Android, APK ve uzman incelemesi çalıştırılmadı.
- İkinci paket: ikinci 120 soruluk özgün deneme, işlem önceliğinde üç yeni etkileşimli örnek. Toplam 801 soru, 17 deneme, 70 konu, 210 kart. Yeni denemede 69 soru ayrıntılı kaynak kontrolü bekliyor; konu referansları mevcut.
- V8 mock DOM ile 15 kontrol daha çalıştırıldı: benzersiz kimlik/soru kökü, seçenekler, dağılım, süre, cevap anahtarı, 120/−30/0 net, GY/GK grupları, laboratuvar kayıt sınırları ve önceki veriler. Başarılı. Genel regresyon paketi ve gerçek tarayıcı çalıştırılmadı.

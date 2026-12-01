# V0.1.3 — test raporu

- Node 22: `node tests/prototype.cjs index.html` 19/19; `node tests/education.cjs index.html` 27/27 (18 bağımsız aritmetik hesap, şema, seçenek dağılımı, profil izolasyonu, günlük kota ve bozuk kayıt denetimleri dahil).
- Chromium/Playwright: `python tests/browser.py index.html` 12/12; `python tests/profiles.py index.html` 10/10; `python tests/education_browser.py index.html` 12/12. Son testte ders, ipucu, yanlış/doğru renkleri, sonuç, ana sayfa kayıtları, tekrar dışlama, 4 viewport ve JS hatası kontrol edildi.
- Toplam 80/80 kontrol; Chromium gerçek DOM ve tıklama, localStorage mock. Gerçek cihaz, gerçek origin, FPS/RAM, erişilebilirlik ve sunucu yük testleri yapılmadı.
- 18 soruda 6 kolay, 6 orta, 6 zor; 5 seçenek, bir doğru (f01 sade biçim koşulu ile), cevap açıklaması, seçilen yanlış seçeneğe özel geri bildirim, ipucu. Editoryal/ÖSYM zorluk kalibrasyonu yok.
- SHA: 001a3a516889d8b72e8f1a3ac8fad36784278b3c.
- Kaynaklar: OpenStax Prealgebra 2e 4. bölüm özeti, 5.3, 6.1, 6.5 ve 6. bölüm özeti. Türkçe metin ve alıştırmalar özgün; kaynak bağlantıları konu doğrulaması için, üçüncü taraf görsel veya uzun alıntı aktarılmadı.

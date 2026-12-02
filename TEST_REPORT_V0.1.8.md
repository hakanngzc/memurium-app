# V0.1.8 test raporu — 2026-12-02

- 166/166 Node VM kontrolü: önceki 151 + 15 yeni (121 sayı doğrusu bileşimi, 8100 kesir çifti, sınırlar, 9 işlem sırası adımı, yanlış seçim, ders bağlantısı, kota/XP değişmeme ve 6 yeni soru cevabı).
- 102/102 Chromium DOM kontrolü: önceki 88 + 14 yeni (laboratuvar giriş, negatif/pozitif/sıfır yön, sıfırlama, pay/payda sınırı, eşitlik, yanlış/doğru işlem, sonraki örnek, ders bağlantısı, koyu tema, 4 viewport, JS hatası). Önceki sayı beklentileri içerik artışıyla güncellendi. Testler gerçek Chromium tıklaması ve render ile yapıldı; localStorage mock.
- Toplam 268/268. Soru bankası 78; deneme soruları 15 ayrı. 13 konu, 39 mikro ders, 39 hazır kart. Bölünebilme soruları bağımsız hesap/çarpan denetimi; kavram kaynağı OpenStax Prealgebra 2e §2.4.
- Geçici kararlar: sayı doğrusu başlangıç/değişim -5..5, kesirler 0..1 ve payda 1..12, işlem sırası üç sabit örnek. Deneyler serbest ve geçici; XP, kota, konu tamamlanması etkilenmez. Fiziksel dokunmatik Android, gerçek origin kalıcılığı, yük/FPS/erişilebilirlik ve sunucu testleri yok. Üretim yayını değil.

- HTML blob SHA: a406bc4aa79ea2190e517c297e2e845e1d0caddb

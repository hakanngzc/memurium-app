# V0.4.0

## V0.4.0 — 2026-12-02

- 46 konu, 138 mikro ders/kart, 276 klasik + 12 interaktif + 63 deneme = 351 özgün soru. Altı konu, 36 klasik ve 12 bağımsız deneme sorusu; 9 mini deneme. Yeni tarih ve ekonomi mini sınavları 8'er dakika (editoryal seçim).
- Önceki 14 açık soruya TBMM, MEB, Tarım ve Orman Bakanlığı, TTK, VGM ve valilik referansları eklendi; eski 231 sorunun ilk kaynak/cevap incelemesi tamamlandı. Uzman incelemesi yok; referans eşlemesi uzman onayı değildir.
- 13 kapsam başlığı kısmen içerikli, 2.497 gerçek kadro ve karar dosyaları korunur. Tam müfredat veya tam KPSS denemesi değildir.
- HTML JavaScript sahte DOM/depolama ile yürütüldü; benzersiz kimlik, seçenek, konu, kaynak, kart, deneme bağlantısı kontrolleri başarılı. Tam Node/Chromium ve fiziksel Android testleri çalıştırılmadı.

```json
{
  "topics": 46,
  "classic": 276,
  "exam": 63,
  "interactive": 12,
  "cards": 138,
  "career": 2497,
  "sourceCount": 46,
  "scopeCount": 46,
  "examCount": 9,
  "stems": 339,
  "valid": true,
  "sources": true,
  "examLinks": true,
  "difficulty": [
    92,
    92,
    92
  ]
}
```

## Ek JavaScript regresyonu

- Seçilmiş 9 test dosyası uyumluluk katmanında yürütüldü: 207 PASS satırı. Node VM yerine JavaScript yürütme ve sahte DOM/depolama kullanıldı; gerçek Chromium veya Android testi değildir.
- Sıralama soruları için bağımsız permütasyon sayımları 3 ve 6; iki yeni denemenin tam doğru cevapla neti 6 ve 6.
- Eski katalog ve mini deneme sayısı beklentileri güncellendi. Tüm regresyon paketi çalıştırılmadı.

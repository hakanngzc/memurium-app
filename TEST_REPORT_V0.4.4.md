# V0.4.4

## V0.4.4 — 2026-12-02 · Kaynak denetimi ve soru kalitesi

- Soru bankası 667, 68 konu, 204 kart, 16 deneme, 8 laboratuvar ve 2.497 gerçek atama kaydı korunur. Yeni soru eklenmedi.
- 108 açık sorudan 66'sı MEB'in kural ve örnekleri, TDK yazım kuralları ve Dışişleri Bakanlığının tarihsel açıklamasıyla yeniden değerlendirildi. 42 soru yalnız konu referansı düzeyinde kaldı. Uzman incelemesi yapılmadı.
- Denetlenen soruların kaynak bağlantıları uygulama verisinde güncellendi; ilgili konu kaynaklarına eklendi. Tam denemenin full043017 soru kökü, yalnızca ilk harf yerine yazımın tamamını değerlendirecek biçimde netleştirildi. Önceki soru kimlikleri ve kullanıcı ilerleme şeması korunur.
- MEB kaynaklarının PDF sayfaları ve HTML ders materyalleri kullanıldı. Kaynak eşlemesi özgün soru cevabının uzman onayı değildir.
- JS uyumluluk ortamında 667 benzersiz soru, 66 yeni kaynak kaydı, 68 konu kaydı, 204 kart, 16 deneme ve tam denemede 120 net doğrulandı. Gerçek tarayıcı, fiziksel Android ve APK testi yok.

```json
{
  "check": {
    "total": 667,
    "unique": 667,
    "topics": 68,
    "career": 2497,
    "cards": 204,
    "exams": 16,
    "reviewed": 66,
    "reviewedValid": true,
    "fullNet": 120,
    "fix": true,
    "sourceRegistry": true
  },
  "counts": {
    "sentenceMeaning": 14,
    "verbals": 12,
    "verbTense": 12,
    "wordTypes": 10,
    "sentenceParts": 10,
    "spelling": 2,
    "punctuation": 1,
    "capitals": 1,
    "fronts": 2,
    "postwarTurkey": 2
  },
  "remaining": 42
}
```

# V0.4.3

## V0.4.3 — 2026-12-02

- 68 konu, 204 kart, 408 klasik + 20 interaktif + 239 deneme = 667 soru. 36 klasik, 8 interaktif ve 120 bağımsız tam deneme sorusu eklendi. 16 deneme, 8 laboratuvar. 2.497 gerçek atama kaydı korundu.
- İlk tam KPSS GY-GK denemesi: 120 soru, 130 dakika; 30 Türkçe, 30 matematik, 27 tarih, 18 coğrafya, 9 vatandaşlık, 6 genel kültür. Dağılım editoryal; ÖSYM sorusu ya da resmi puan değildir. 11 özgün okuma metni. Resmî süre kaynağı: https://www.osym.gov.tr/2026-kpss-ortaogretim-pazar-gunu-yapilacak
- Sınav oturumu, 120. soruya geçiş, işaretleme, kaydetme şeması, süre sonu ve net kontrolü (100 doğru, 12 yanlış, 8 boş = 97 net) JS uyumluluk katmanında doğrulandı. Tam doğru 120 net.
- MEB konu kaynakları ve AYM anayasa metni kullanıldı. Yeni deneme sorularında konu referansı, metin, hesap ve madde dayanağı ayrıştırıldı. Uzman incelemesi yapılmadı. Tam müfredat değil.
- Gerçek Chromium, Android ve APK testi yok. Tam regresyon henüz açık.

```json
{
  "topics": 68,
  "classic": 408,
  "interactive": 20,
  "exam": 239,
  "cards": 204,
  "career": 2497,
  "ids": 667,
  "examCount": 16,
  "distribution": {
    "Türkçe": 30,
    "Matematik": 30,
    "Tarih": 27,
    "Coğrafya": 18,
    "Vatandaşlık": 9,
    "Genel kültür": 6
  },
  "full": 120,
  "minutes": 130,
  "time": 7800,
  "keys": true,
  "dupes": [],
  "saved": true,
  "timeout": "timeout",
  "perfect": 120,
  "mixed": {
    "correct": 100,
    "wrong": 12,
    "blank": 8,
    "net": 97
  },
  "passages": 11,
  "allLinked": true,
  "answerPositions": [
    24,
    23,
    25,
    24,
    24
  ]
}
```

## Regresyon

- Seçilmiş 11 JavaScript test dosyası uyumluluk katmanında başarıyla yürütüldü: 313 PASS satırı. Okuma soruları benzersizliği metin + soru kökü üzerinden kontrol edilir. Eski 5 metinlik deneme testi 16 yeni toplam metne uyarlandı.
- Hız birimi km/sa olarak açıklaştırıldı. Önceki sürümlerin denetim filtreleri güncellendi, bu adımda yürütülmedi. 113 soru konu referansı seviyesindedir; ayrıntılı cevap kaynak denetimi açık.

## Tam deneme kullanılabilirlik ve kalite düzeltmesi

- GY/GK optik bölümleri, bölüm başı cevap sayacı, sonraki boş/işaretli soruya atlama, seçili soruda aria-current; tam deneme katalogda ilk sırada. GY ve GK netleri ayrı gösterilir. Kayıt şeması değiştirilmedi.
- 30 matematik anahtarı bağımsız hesaplarla karşılaştırıldı; 47a sorusunda rakam ve üç basamak koşulu açıklandı.
- Kültür ve Turizm Bakanlığı'nın Dünya Miras Listesi, Göbeklitepe ve geçici liste sayfalarından 5 genel kültür sorusuna doğrudan kaynak dayanağı işlendi. 108 soru yalnız konu referansı düzeyinde. Uzman incelemesi ve gerçek cihaz testi hâlâ açık.
- JavaScript uyumluluk kontrolü: 120 optik düğmesi, boş/işaretli kısayollar, 53,75 GY + 43,25 GK = 97 net, süre bitimi, mini deneme uyumluluğu; 30 matematik anahtarı doğrulandı.

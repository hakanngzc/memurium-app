# V0.4.1

## V0.4.1 — 2026-12-02

- 53 konu, 159 mikro ders/kart, 318 klasik + 12 interaktif + 83 deneme = 413 soru. 7 yeni konu, 42 klasik ve 20 ayrı deneme sorusu. 11 mini deneme; yeni Türkçe 14 dakika ve matematik 16 dakika (editoryal süre seçimi).
- Yavuz, Kanuni, ovalar/platolar, cümlede anlam, sözel mantık, kümeler, köklü sayılar. Yedi görsel özet, 21 açılır kendini dene alıştırması. SVG Venn diyagramı özgün; harici asset yok. Alıştırmalar puanlanan yeni laboratuvar değildir.
- Eski 351 sorunun denetim durumu korunur. 11 yeni cümlede anlam sorusunun konu referansı mevcut; bağımsız dil uzmanı denetimi açık. 13 kapsam başlığı kısmi, tam müfredat değil. 2.497 kadro ve karar arşivi değişmedi.
- JavaScript sahte DOM/depolama ile çalıştırıldı; içerik, kaynak, görsel üretimi, deneme bağlantıları ve tam doğru neti kontrol edildi. Gerçek Chromium, fiziksel Android ve APK çalıştırılmadı.

```json
{
  "topics": 53,
  "classic": 318,
  "exam": 83,
  "interactive": 12,
  "cards": 159,
  "career": 2497,
  "sourceCount": 53,
  "scopeCount": 53,
  "examCount": 11,
  "stems": 401,
  "valid": true,
  "sources": true,
  "examLinks": true,
  "difficulty": [
    106,
    106,
    106
  ],
  "subjects": {
    "Türkçe": 7,
    "Matematik": 16,
    "Tarih": 13,
    "Coğrafya": 11,
    "Vatandaşlık": 4,
    "Genel kültür": 2
  },
  "units": 24,
  "visuals": true,
  "examNets": [
    10,
    10
  ]
}
```

## Ek regresyon ve editoryal kontrol

- 10 seçilmiş JavaScript test dosyası, sahte DOM/depolama ve VM uyumluluk katmanında yürütüldü: 298 PASS.
- Son metin düzeltmesinden sonra 8 ek hesap, içerik ve görsel üretimi kontrolü başarılı. sm4101 günleri açıkça belirtir. Venn görselinin erişilebilir açıklaması düzeltildi.
- Eski sürüm denetim dosyaları korunur. Eski Chromium testlerindeki katalog sayıları güncellendi; gerçek tarayıcı çalıştırılmadı. Tam regresyon açık.

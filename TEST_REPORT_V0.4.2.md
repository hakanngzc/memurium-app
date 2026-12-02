# V0.4.2

## V0.4.2 — 2026-12-02

- 62 konu, 186 mikro ders/kart, 372 klasik + 12 interaktif + 119 deneme = 503 soru. 9 yeni konu, 54 klasik ve 36 ayrı deneme sorusu. 15 mini/branş denemesi. Yeni denemeler 8/8/12/8 soruludur; süreler 12/12/18/12 dakika (editoryal seçim).
- Yeni İş ve havuz atölyesi: altı puanlanabilir görev, ilk deneme geri bildirimi ve profil bazlı tekil tamamlama kaydı. Banka sayısına eklenmez; 8 laboratuvar, toplam 26 görev.
- Önceki 11 Türkçe konu referansı açık tutuldu; 20 yeni dil bilgisi sorusu da uzman denetimi bekler. Konu kaynakları MEB; anayasa AYM m.75–89, 101, 104, 116. 13 kapsam başlığı kısmi. 2.497 gerçek kadro korunur.
- JavaScript sahte DOM/depolama ile çalıştırıldı; soru kimliği, seçenek, kaynak, kapsam, deneme netleri ve laboratuvar tekrar/yanlış/başarı kontrolü geçti. Gerçek Chromium, Android ve APK testi yok.

```json
{
  "topics": 62,
  "classic": 372,
  "exam": 119,
  "interactive": 12,
  "cards": 186,
  "career": 2497,
  "sourceCount": 62,
  "scopeCount": 62,
  "examCount": 15,
  "stems": 491,
  "valid": true,
  "sources": true,
  "examLinks": true,
  "difficulty": [
    124,
    124,
    124
  ],
  "subjects": {
    "Türkçe": 9,
    "Matematik": 19,
    "Tarih": 15,
    "Coğrafya": 11,
    "Vatandaşlık": 6,
    "Genel kültür": 2
  },
  "units": 28,
  "examNets": [
    8,
    8,
    12,
    8
  ],
  "labCount": 8,
  "labTasks": 26,
  "lab": true,
  "wrong": true,
  "duplicate": true,
  "labUI": true
}
```

## Seçilmiş regresyon

- 10 eski çekirdek test dosyası VM uyumluluk katmanında çalıştırıldı: 312 PASS.
- Yeni V0.4.2 testinin kaçış karakteri hatası giderildi, tekrar yürütüldü ve geçti (profil izolasyonu dahil). Toplam 313 PASS satırı; gerçek Node/Chromium/Android değil.
- Önceki denetim testlerinin sayı ve anlık arşiv filtreleri güncellendi, bu adımda ayrıca yürütülmedi.

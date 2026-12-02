# V0.2.5 test ve aktarım raporu

## V0.2.5 — 2026-12-02
- 29 anket ve 781 onaylı cevap korunuyor; karar arşivi değiştirilmedi.
- Kullanıcıdan alınan 10 ÖSYM PDF'nin 98 sayfası işlendi. 2026/1 tam dönem arşivi: 141 ortaöğretim, 410 önlisans, 555 lisans, toplam 1106 program; 2083 kontenjan, 2082 yerleşen, 1 boş. Sonuç ve tercih kod kümeleri birebir eşleşti. Tüm 1106 kaydın kodları mevcut, kullanılan 207 farklı kod açıklanıyor. 1187 ayrı nitelik açıklaması ve öğrenim alanı kod eşlemeleri. 40 eski 2025/1 lisans kaydı korunuyor, o dönem için şartlar doğrulanmadı. Toplam 1146 kayıt.
- Bağımsız ilk sütun kod sayımı, kota ve il/unvan denetimleri, tekillik, puan aralığı; boş kadro puanı null, filtre dışında. Nitelik metni ve özel koşul yönlendirmeleri dosyadan. İlçe/istihdam bilgisi, nitelik açıklaması araması. Kaynaklar ayrı ekranda.
- 244/244 Node VM, 163/163 Chromium, 4/4 sentetik PDF kontrolü; toplam 411/411. Gerçek 10 dosya aktarımı ayrıca doğrulandı. Mock localStorage; Android, gerçek origin, performans ve sunucu testleri açık. Eğitim içeriği değişmedi.
- Kaynak PDF'ler repoya konulmadı. Belge SHA256 ve sayfa sayımları manifestte. Tam dönem geçmiş verisi güncel ilan veya otomatik uygunluk değildir; özel koşul referansları için ek kılavuz gerekebilir.
- Sonraki: tercih listesi, kadro karşılaştırma ve bölüm/alan bazlı filtreleme; 2025/1 tamamlama. Üretim yayını yok.

HTML blob f0045ca84f85bc43c4a6e22f60e6a21488e77517. PDF kaynak hash ve satır sayımları tools/osym-2026-1-manifest.json. 1250 nitelik satırından 1187 ayrı açıklama. Boş kadro 301017843. Kurum adı sonuç tablosundan; ilçe/istihdam tercihten. 2026/1 kodlarının tamamı eşleşti; 2025/1 kısmi.

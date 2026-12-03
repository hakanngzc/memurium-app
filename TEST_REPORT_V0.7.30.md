# Memurium V0.7.30 test raporu

## Çevrimdışı derleme ve içerik

- Node.js 24 ile `node build.cjs` ve `node tools/offline-verify.cjs` geçti. Kaynaktan üretilen HTML, teslim edilen HTML ile bayt düzeyinde eşleşti.
- Ana denetim 11.817 kontrol kaydetti. Önceki sürümlere ait ek gruplar, 36 yeni matematik cevabı ve 52 yeni resmî cevap kaydı da denetlendi.
- 5.029.206 soru çifti karşılaştırıldı. Sözcük benzerliği eşiğini geçen çift veya aynı normalleştirilmiş soru kökü bulunmadı.
- 41 eski Node betiğinin ayrı karşılaştırmasında, 9 başarılı ve 32 başarısız sonuç her iki sürümde aynıydı. Bazı eski sabit beklentiler ve çalışma kopyasına alınmayan tarihsel JSON girdileri bu taramayı sınırladı.

## Etkileşim regresyonları

- `tests/splash.cjs` otomatik geçişi, kapı animasyonundan önce ve animasyon sırasında atlamayı, odak aktarımını ve azaltılmış hareketle üç başlangıç yolunu doğruladı.
- `tests/card-storage.cjs` bir yazma hatasında kart değerinin ve açık ekranın korunmasını, ardından yeniden denemeyi doğruladı. Önceki sürümde test beklenen nedenle başarısız oldu.

Mobil etkileşim denetimleri DOM benzetiminde çalıştı. Bu oturumda fiziksel Android, tarayıcıda görünüm ve uzman içerik incelemesi yapılmadı.

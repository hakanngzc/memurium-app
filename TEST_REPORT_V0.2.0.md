# V0.2.0 test raporu

- 186/186 Node VM, 126/126 Chromium DOM/etkileşim; toplam 312/312.
- Önceki 292 kontrol korunur; kaynak satırı beklentisi merkezileştirme talimatına göre güncellendi. Yeni 8 VM ve 12 Chromium kontrolü: 81 il, geçerli koordinatlar, seçim, zoom sınırları, mod değişimi, kaynak erişimi, derslerde kaynak satırı yok, deniz alıştırması, dört ekran boyutu, klavye ve liste seçimi, JS hatası yok.
- Harita asseti: Ali Han Turkey-SVG-Map, MIT; 81 il poligon grubu. Vektör verisi hafifletildi (1.1 SVG birimi, tam sayı yuvarlama); deniz noktaları yaklaşık, küçük adalar/ayrıntılar genelleşebilir. Resmi harita değildir.
- Chromium gerçek DOM ve tıklama; mock localStorage. Fiziksel Android, gerçek origin kalıcılığı, kapsamlı erişilebilirlik ve performans testleri yapılmadı.
- Bu sürümde 14 konu, 42 mikro ders, 84 normal soru, 15 deneme sorusu, 42 kart, 7 laboratuvar korunmuştur. Yeni soru/konu yok. Yanlış defteri, ortak interaktif motor, aralıklı tekrar ve laboratuvar ilerleme kaydı yapılmadı.
- HTML Git blob: `f0c5778fe5108ef1ca7372d880c681e69e6a21c8`.

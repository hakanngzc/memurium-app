# V0.1.7 — 2026-12-02

- Node VM 151/151: 131 önceki + 20 yeni (coach.cjs). 6 yeni sorunun cevapları bağımsız aritmetik ile kontrol edildi; seçeneklerin tek doğru olması doğrulandı.
- Chromium/Playwright 88/88: 73 önceki + 15 yeni (coach_browser.py). Toplam 239/239. Eski testlerde yalnız yeni içerik/kart adetleri güncellendi. Son derlemede çalıştırıldı.
- Yeni testler: eski kaydı dönüştürme, süre sınırları, tek aktif sayaç, başlangıç/duraklatma/devam, kayda alıp geri yükleme, otomatik bitirme, mola hariç tutma, serbest sayaç, silme, günlük görev reseti, profil izolasyonu, gerçek eğitim istatistiği, çift süre saymama, kayıt sınırı ve bozuk veri. Tarayıcıda gerçek etkileşim, dört ekran boyutu, koyu tema ve hata kontrolü. Ekran görüntüleri oluşturuldu.
- Gerçek DOM ve tıklama; localStorage taklidi, hızlandırılmış test saati. Fiziksel Android cihaz, gerçek origin kalıcılığı, erişilebilirlik, FPS/RAM, gerçek bildirim ve üretim sunucu entegrasyonu test edilmedi. Cihaz saati değiştirilebilir.
- Geçici uygulama kararları: tek global aktif odak sayacı, profil başına son 500 odak kaydı, odak 5–60 dk / mola 1–15 dk / serbest odak 120 dk üst sınır. Odak kaydı bitiş gününe yazılır, aktif dikkat ölçümü değildir; eğitim süresiyle toplanmaz, XP veya kota değiştirmez. Mola kayıt dışı. Günlük standart plan manuel; Premium kişisel algoritma, AI, arka plan bildirimi ve otomatik döngü henüz yok.
- Üslü sayılar ve işlem önceliği: üç özgün mikro ders/örnek, 6 özgün soru ve 3 hazır kart. Kaynak: https://openstax.org/books/prealgebra-2e/pages/2-1-use-the-language-of-algebra (2026-12-02 kontrol). Zorluk editoryal tahmin, öğretmen incelemesi yok.
- HTML Git blob: 775415dbeb8eea2ca5f4a111a8eb94b7c059513f.

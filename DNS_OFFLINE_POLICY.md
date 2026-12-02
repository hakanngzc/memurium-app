# DNS / çevrimdışı geliştirme ve teslimat

Yerel çalışma ortamında 2026-12-02 tarihinde github.com, api.github.com ve raw.githubusercontent.com DNS çözümlemesi başarısız. GitHub yetkili bağlantısı aynı anda kaynak okuma ve yazmada başarılı. Bu durum uygulama hatası değildir. Sistem DNS ayarları ve dış ağ politikası bu depo tarafından yönetilemez; resolver değiştirme, sabit IP, TLS doğrulamasını kapatma veya kalıcı DNS garantisi yok.

## Zorunlu geliştirme yolu
1. Kaynakları önce yerel mevcut dosyalardan veya yetkili GitHub bağlantısından oku. DNS hatası varsa aynı isteği sonsuz döngüde tekrar etme. GitHub bağlantısında branch/ref ve dosya SHA doğrula; dosya güncellemesinde güncel blob SHA kullan.
2. Derleme: Node standart kütüphaneleri ile `node build.cjs`. Paket indirme, CDN ve npm install gerektirmez. Tek dosya HTML içeriği depoya da kaydedilir.
3. `node tools/offline-verify.cjs` ile kaynak derlemesi ve güncel veri bütünlüğü sınanır. Ağ gerektiren APK/uzman/tarayıcı çalışması ayrı raporlanır.
4. İndirilebilir teslimatlar için doğrulanmış commit üzerinden index.html ve GitHub kaynak arşivi; yerel dosya bağlantısı ancak dosyanın gerçekten oluşturulması halinde. GitHub erişimi de yoksa yerel çalışma ve testler sürdürülebilir, uzak aktarım doğrulanmış sayılmaz.
5. Her sürümde development dalı, kaynaklar, HTML blob ve test raporu eşleşmesi doğrulanır. Main dalı kararlı yayın için korunur.
6. Gerçek DNS erişiminin düzelip düzelmediği ayrı ağ denetimiyle ölçülür; uygulamaya veya rapora yanlış başarı yazılmaz.

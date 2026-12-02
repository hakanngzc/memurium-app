# Memurium V0.1.5

Geliştirme prototipi. `index.html` çevrimdışı tek dosya; `node build.cjs` ile kaynaklardan oluşturulur.

5 ders, 6 ünite, 11 konu, 33 mikro ders, 33 çözümlü örnek, 66 soru ve 33 hazır bilgi kartı. Kişisel notlar, özel bilgi kartları, biliyorum/bilmiyorum kayıtları profil bazında yereldir. Tam müfredat ve üretim sürümü değildir.

Testler: `for t in tests/*.cjs; do node "$t" index.html || exit 1; done` ve `for t in tests/*.py; do python "$t" index.html || exit 1; done`. Chromium/Playwright gerekli. Gerçek tarayıcı DOM kullanılır; localStorage mock.

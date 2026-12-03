// Original mathematics practice with individually worked answers.
const mathematicsPractice0730 = [
  {id:'focus0730temel', title:'Matematik odak denemesi · Temel işlemler', minutes:15, items:[
    ['integers','Orta','−18 − [7 − (−9)] + 4 × (−3) işleminin sonucu kaçtır?','−46',['−34','−28','−22','−10'],'Köşeli parantez 16, çarpım −12 olur. Sonuç −18 − 16 − 12 = −46.'],
    ['fractions','Orta','5/6 − (1/4 ÷ 9/10) işleminin sonucu kaçtır?','5/9',['1/3','23/60','7/12','7/9'],'Parantez içi 1/4 × 10/9 = 5/18. 5/6 = 15/18 olduğundan fark 10/18 = 5/9.'],
    ['absolutevalue','Orta','|2x − 7| < 5 eşitsizliğini sağlayan kaç tam sayı vardır?','4',['3','5','6','7'],'−5 < 2x − 7 < 5 eşitsizliğinden 1 < x < 6 çıkar. 2, 3, 4 ve 5 uygundur. 1 ve 6 uç değerlerdir ve alınmaz.'],
    ['divisibility','Orta','Dört basamaklı 47a2 sayısı 12 ile tam bölünüyor. a rakamı kaçtır?','5',['1','2','7','8'],'Son iki basamağın 4 ile bölünebilmesi için a tek olmalı. Rakamlar toplamı 13 + a, 3 ile bölünmelidir. Bu iki koşulu yalnızca 5 sağlar.'],
    ['ratio','Orta','Kırmızı ve beyaz boyaların kütleleri 4:7 oranındadır. 12 kg kırmızı boya eklenince oran 8:7 oluyor. Son toplam kaç kg’dır?','45',['33','39','42','54'],'Beyaz boya 7k olarak sabit kalır. Kırmızı boya 4k’dan 8k’ya yükselir. 4k = 12, k = 3 ve son toplam 15k = 45 kg’dır.'],
    ['percent','Orta','Bir ürünün alınan miktarı %25 artıyor, birim fiyatı %12 azalıyor. Buna göre toplam ödeme yüzde kaç artar?','10',['7','12','13','15'],'Toplam ödeme miktar ile birim fiyatın çarpımıdır. Değişim katsayısı 1,25 × 0,88 = 1,10; artış %10’dur.'],
    ['exponents','Orta','(8³ ÷ 4²) × 2⁻³ işleminin sonucu kaçtır?','4',['2','8','16','32'],'Tabanları 2 yapınca üsler 9 − 4 − 3 = 2 olur. Sonuç 2² = 4.'],
    ['radicals','Kolay','(√80 + √45) ÷ √5 işleminin sonucu kaçtır?','7',['5','6','8','9'],'√80 = 4√5 ve √45 = 3√5. Pay 7√5 olduğundan bölüm 7’dir.'],
    ['equations','Kolay','3(x − 2) − 2(5 − x) = 19 denkleminde x kaçtır?','7',['3','5','6','9'],'İkinci parantezin her iki terimi de −2 ile çarpılır. 3x − 6 − 10 + 2x = 19 denklemi 5x = 35 sonucunu verir.'],
    ['gcdlcm','Orta','İki alarm 09.12’de birlikte çalıyor. Biri 18, öteki 24 dakikada bir tekrarlanıyor. 09.12’den sonra saat 15.00’e kadar kaç kez daha birlikte çalarlar?','4',['3','5','6','7'],'EKOK(18,24) = 72 dakikadır. Başlangıçtan 15.00’e kadar 348 dakika geçer. Bu süre içinde 72, 144, 216 ve 288. dakikalarda birlikte çalarlar.'],
    ['sets','Orta','50 öğrenciden 31’i satranç, 27’si tiyatro etkinliğine katılıyor. 14 öğrenci iki etkinliğe de katılıyor. Yalnız bir etkinliğe katılanların sayısı, ikisine de katılmayanların sayısından kaç fazladır?','24',['16','20','28','30'],'Yalnız satrançta 17, yalnız tiyatroda 13 öğrenci var. En az birine katılan 44 kişi, ikisine de katılmayan 6 kişidir. Fark 30 − 6 = 24.'],
    ['factorization','Orta','x sıfırdan farklı bir gerçek sayı ve x + 1/x = 5 ise x² + 1/x² kaçtır?','23',['20','24','25','27'],'Eşitliğin karesi x² + 2 + 1/x² = 25 olur. Aranan toplam 25 − 2 = 23.']
  ]},
  {id:'focus0730problem', title:'Matematik odak denemesi · Problemler', minutes:20, items:[
    ['motion','Orta','Bir araç 80 km’yi 64 km/sa, sonraki 40 km’yi 80 km/sa hızla gidiyor. Arada 15 dakika mola veriyor. Mola dâhil tüm yolculuğun ortalama hızı kaç km/sa olur?','60',['50','64','68','72'],'Süreler 80/64 = 1,25, 40/80 = 0,50 ve 15/60 = 0,25 saattir. Toplam 120 km, 2 saatte tamamlanır.'],
    ['work','Orta','Bir işi birinci makine 12, ikinci makine 18 saatte bitiriyor. Birlikte 3 saat çalıştıktan sonra birinci makine ayrılıyor. İkinci makine kalan işi kaç saatte bitirir?','10,5',['7,5','9','12','13,5'],'İlk 3 saatte 3 × (1/12 + 1/18) = 5/12 iş biter. İkinci makine kalan 7/12’yi 18 × 7/12 = 10,5 saatte bitirir.'],
    ['mixture','Orta','Kütlece %30 tuz içeren 200 g homojen karışımdan 50 g alınıp yerine kütlece %10 tuz içeren 50 g karışım ekleniyor. Son karışımın tuz yüzdesi kaçtır?','25',['20','22,5','27,5','30'],'Başlangıçta 60 g tuz vardır. Alınan bölümle 15 g gider, eklenen bölümle 5 g gelir. Son oran 50/200 = %25.'],
    ['age','Orta','İki kardeşin yaşları toplamı 4 yıl önce 48’di. Yaşları arasında 14 yıl olduğuna göre 7 yıl sonra büyük kardeşin yaşının küçük kardeşin yaşına oranı kaçtır?','3/2',['4/3','5/3','7/4','2'],'Bugünkü toplam 56, fark 14’tür. Yaşlar 35 ve 21’dir. 7 yıl sonra 42/28 = 3/2.'],
    ['statistics051','Orta','Bir gruptaki 12 ölçümün ortalaması 18, başka gruptaki 8 ölçümün ortalaması 23’tür. 20 ölçümün tamamının ortalaması kaçtır?','20',['19','19,5','20,5','21'],'Toplam değer 12 × 18 + 8 × 23 = 400’dür. Ölçüm başına ortalama 400/20 = 20.'],
    ['equations','Orta','Bir etkinlikte öğrenci bileti 30 TL, tam bilet 50 TL’dir. Satılan 14 biletin toplam bedeli 560 TL ise kaç tam bilet satılmıştır?','7',['5','6','8','9'],'Tümü öğrenci bileti olsaydı 420 TL olurdu. Her tam bilet 20 TL ekler. Fark 140 TL olduğundan 140/20 = 7 tam bilet vardır.'],
    ['work','Zor','Başlangıçta içinde 18 L su bulunan 72 L’lik depoya dakikada 9 L su akıyor. 4 dakika sonra, dakikada 3 L su boşaltan gider açılıyor ve su akmaya devam ediyor. Depo başlangıçtan kaç dakika sonra dolar?','7',['5','6','8','9'],'İlk 4 dakikada su miktarı 54 L’ye ulaşır. Gider açılınca net dolum 6 L/dk’dır. Kalan 18 L için 3 dakika, toplam 7 dakika gerekir.'],
    ['percent','Orta','Bir ürünün fiyatı önce %20 artıyor. Yeni fiyata yüzde kaç indirim uygulanırsa ilk fiyatın %90’ına düşülür?','25',['20','24','28','30'],'İndirimden sonraki fiyatın zamlı fiyata oranı 0,90/1,20 = 0,75’tir. Geriye %75 kaldığına göre indirim %25’tir.'],
    ['motion','Zor','Aralarında 150 km olan iki bisikletli birbirine doğru gidiyor. Saatte 24 km giden ilk bisikletli, saatte 18 km giden ikinciden 1 saat önce yola çıkıyor. İlk bisikletli karşılaşma anına kadar kaç km gider?','96',['72','84','90','108'],'İkinci bisikletli başladığında aralarında 126 km kalır. Birlikte bu farkı saatte 42 km kapatırlar, 3 saat sonra karşılaşırlar. İlk bisikletli 4 × 24 = 96 km gider.'],
    ['ratio','Orta','Bir çizimin ölçeği 1:250’dir. Gerçekte 15 m olan bir kenar çizimde kaç cm olur?','6',['0,6','3,75','37,5','60'],'Gerçek uzunluk 1.500 cm’dir. Çizimde 1.500/250 = 6 cm olur.'],
    ['percent','Zor','Birim maliyetleri eşit ürünlerin dörtte biri %20 kârla, kalanı %10 zararla satılıyor. Tüm satışın toplam maliyete göre sonucu nedir?','%2,5 zarar',['%2,5 kâr','%5 zarar','%5 kâr','Başabaş'],'Toplam maliyet 100 birim alınırsa ilk grupta 25 × 0,20 = 5 kâr, diğer grupta 75 × 0,10 = 7,5 zarar olur. Net 2,5 birim zarar vardır.'],
    ['inequalities','Orta','Sabit servis ücreti 42 TL olan bir siparişte her ürün 18 TL’dir. Ödeme 200 TL’yi geçmeyecekse en çok kaç ürün alınabilir?','8',['7','9','10','11'],'Ürün bütçesi en fazla 200 − 42 = 158 TL’dir. 8 ürün 144 TL, 9 ürün 162 TL tuttuğundan en çok 8 ürün alınabilir.']
  ]},
  {id:'focus0730geosay', title:'Matematik odak denemesi · Geometri ve sayma', minutes:20, items:[
    ['polygons051','Kolay','İç açıları toplamı 1.260° olan dışbükey çokgen kaç kenarlıdır?','9',['7','8','10','11'],'Bir köşeden çizilen köşegenler çokgeni n − 2 üçgene ayırır. (n − 2) × 180° = 1.260° eşitliğinden n = 9.'],
    ['pythagoras','Orta','25 dm uzunluğundaki merdivenin alt ucu önce dik duvardan 7 dm, sonra 15 dm uzakta duruyor. Duvara dayanan üst uç kaç dm aşağı iner?','4',['3','5','6','8'],'İlk yükseklik √(25² − 7²) = 24 dm. İkincisi √(25² − 15²) = 20 dm. Düşüş 4 dm’dir.'],
    ['geometryarea','Orta','Dış ölçüleri 18 cm ve 12 cm olan dikdörtgen bir çerçevenin dört kenarı da 2 cm genişliğindedir. Açıklık hariç çerçeve kaç cm²’dir?','104',['56','76','96','112'],'Açıklığın her boyutundan iki karşı kenar için toplam 4 cm çıkarılır. Çerçeve alanı 18 × 12 − 14 × 8 = 104 cm².'],
    ['circle','Orta','Altı santimetre yarıçaplı yuvarlak bir pizzadan merkezden iki düz kesim yapılarak alanı 15π cm² olan bir dilim çıkarılıyor. Dilimin sivri ucundaki açı kaç derecedir?','150',['90','120','135','180'],'Bütün pizzanın alanı 36π cm²’dir. Dilim, alanın 15/36’sını kaplar. Merkez açısı da 360° × 15/36 = 150° olur.'],
    ['probability051','Zor','Adil ve birbirinden ayırt edilebilen iki standart zar atılıyor. Toplamın 9’dan büyük olması ve zarlardan en az birinin 6 gelmesi olasılığı kaçtır?','5/36',['1/12','1/9','1/6','7/36'],'Uygun sıralı çiftler (6,4), (4,6), (6,5), (5,6) ve (6,6)’dır. 36 eş olasılıklı çiftin 5’i uygundur.'],
    ['combination051','Orta','Bir kurul için 5 öğretmenden 2’si, 4 öğrenciden 1’i seçilecektir. Kaç farklı kurul oluşturulabilir?','40',['20','30','50','80'],'Öğretmen çifti 5 × 4 ÷ 2 = 10 biçimde seçilir. Her çift için 4 öğrenci seçeneği olduğundan 40 kurul vardır.'],
    ['permutation051','Zor','Beş farklı kitap yan yana dizilecektir. Belirli iki kitap yan yana gelmeyecekse kaç farklı diziliş yapılabilir?','72',['24','48','60','96'],'Toplam 5! = 120 dizilişten, iki kitabı tek blok sayınca elde edilen 4! × 2 = 48 bitişik diziliş çıkarılır.'],
    ['counting051','Zor','0, 1, 2, 3 ve 4 rakamları kullanılarak rakamları farklı kaç üç basamaklı çift sayı yazılabilir?','30',['18','24','28','36'],'Birler 0 ise 4 × 3 = 12 sayı vardır. Birler 2 veya 4 ise yüzler basamağına 3, onlar basamağına 3 aday kalır. Toplam 12 + 2 × 3 × 3 = 30.'],
    ['triangleSimilarity','Zor','Benzer iki üçgenin karşılıklı kenarları 3:5 oranındadır. Alanları arasındaki fark 64 cm² olduğuna göre büyük üçgenin alanı kaç cm²’dir?','100',['80','96','120','160'],'Alan oranı 9:25’tir. Fark 16 pay ve 64 cm² olduğundan bir pay 4 cm², büyük alan 25 × 4 = 100 cm²’dir.'],
    ['triangleInequality','Zor','İki kenarı 4 cm ve 9 cm olan bir üçgenin üçüncü kenarı tam sayı, çevresi 3’ün katıdır. Üçüncü kenar için mümkün uzunlukların toplamı kaç cm’dir?','19',['14','17','20','21'],'Üçüncü kenar x için 5 < x < 13 olmalıdır. 13 + x, 3’ün katıysa uygun x değerleri 8 ve 11’dir. Toplam 19’dur.'],
    ['statistics051','Orta','Küçükten büyüğe sıralanmış 4, 7, x, 16, 20, 24 veri grubunun ortancası 13’tür. x kaçtır?','10',['7','9','12','13'],'Altı değer olduğu için ortanca, üçüncü ve dördüncü değerlerin ortalamasıdır. (x + 16)/2 = 13 ise x = 10.'],
    ['circle','Orta','Aynı çember üzerindeki iki yayın uzunlukları 2:3 oranındadır. Büyük yayın merkez açısı küçük yayın merkez açısından 60° fazladır. Küçük yayın merkez açısı kaç derecedir?','120',['40','60','90','150'],'Aynı çemberde yay uzunlukları merkez açılarıyla doğru orantılıdır. Açılar 2k ve 3k ise fark k = 60°, küçük açı 120° olur.']
  ]}
];

const practiceAnswerPositions0730 = [
  [1,3,0,4,2,3,1,2,4,0,3,1],
  [2,4,1,3,0,4,2,0,3,1,4,2],
  [3,0,2,1,4,0,2,3,1,4,0,2]
];

for (const [examIndex, {id, title, minutes, items}] of mathematicsPractice0730.entries()) {
  const ids = [];
  for (const [itemIndex, [topicId, difficulty, prompt, key, distractors, solution]] of items.entries()) {
    const topic = topicBy(topicId);
    const questionId = id + '_' + String(itemIndex + 1).padStart(2, '0');
    const answer = practiceAnswerPositions0730[examIndex][itemIndex];
    const options = [...distractors];
    options.splice(answer, 0, key);
    const sourceRefs = (officialTopicSources[topicId] ?? []).map(([url]) => url);
    if (topic?.subject !== 'Matematik' || examQ(questionId) || options.length !== 5 ||
        new Set(options).size !== 5 || !sourceRefs.length ||
        !sourceRefs.every(url => approvedEducationalSource(url))) {
      throw new Error('Geçersiz matematik deneme sorusu: ' + questionId);
    }
    examQuestions.push({
      id:questionId, subject:topic.subject, topic:topic.title, topicId,
      prompt, options, answer, solution, difficulty,
      difficultyBasis:'editorial-estimate',
      sourceStatus:'calculation-reviewed', sourceEvidence:solution, sourceRefs
    });
    ids.push(questionId);
  }
  exams.push({id, title, type:'Branş', minutes, ids});
}

// Original branch tests. Topic references point to official institutional material.
const branchIds0731 = [];
function addBranch0731(id, title, subject, minutes, records) {
  if (examBy(id)) throw Error('V0.7.31 duplicate branch ' + id);
  const ids = [];
  for (const [index, line] of records.trim().split('\n').entries()) {
    const fields = line.split('|');
    const [topicId, difficulty, prompt, key, distractors, solution, passage] = fields;
    const topic = topicBy(topicId), questionId = id + '_' + String(index+1).padStart(2,'0');
    const answer = (index*3+Math.floor(index/5)+id.length)%5;
    const options = distractors.split(';');
    options.splice(answer,0,key);
    const sourceRefs = officialTopicSources[topicId]?.map(([url]) => url) ?? [];
    if (fields.length < 6 || fields.length > 7 || topic?.subject !== subject ||
        !['Kolay','Orta','Zor'].includes(difficulty) || !prompt || !key || !solution ||
        examQ(questionId) || options.length !== 5 || new Set(options).size !== 5 ||
        !sourceRefs.length || !sourceRefs.every(approvedEducationalSource)) {
      throw Error('V0.7.31 invalid branch item ' + questionId);
    }
    examQuestions.push({
      id:questionId, subject, topic:topic.title, topicId, prompt, options, answer, solution,
      difficulty, difficultyBasis:'editorial-estimate',
      sourceStatus:subject==='Matematik'?'calculation-reviewed':passage?'passage-evidence':'original-language-reasoning',
      sourceEvidence:solution, sourceRefs, ...(passage?{passage}:{})
    });
    ids.push(questionId);
  }
  exams.push({id,title,type:'Branş',minutes,ids});
  branchIds0731.push(...ids);
}

addBranch0731('focus0731math','Matematik branş denemesi · Sayı ve işlem','Matematik',35,`
digits062|Orta|İki basamaklı bir sayının rakamları toplamı 11’dir. Rakamlarının yeri değiştirildiğinde sayı 27 azalıyor. İlk sayı kaçtır?|74|47;65;83;92|Onlar basamağı a, birler basamağı b ise 9(a−b)=27 ve a+b=11. Buradan a=7, b=4 bulunur.
sequence062|Orta|Beş ardışık tek tam sayıdan ortadaki çıkarılınca kalan sayıların toplamı 68 oluyor. Çıkarılan sayı kaçtır?|17|13;15;19;21|Ortadaki x ise kalanlar x−4, x−2, x+2 ve x+4. Toplamları 4x=68 olduğundan x=17.
numberSets063|Orta|0,272727… devirli sayısının en sade kesir biçiminde pay ile paydanın toplamı kaçtır?|14|11;12;17;33|x=0,2727… için 100x−x=27. x=27/99=3/11 ve 3+11=14.
gcdlcm|Orta|Pozitif iki tam sayının EBOB’u 6, EKOK’u 72’dir. Sayılardan biri 18 ise öteki kaçtır?|24|12;30;36;54|Sayıların çarpımı EBOB ile EKOK’un çarpımıdır. Öteki sayı 6×72/18=24.
integers|Orta|−9 ile 7 arasındaki uçlar dâhil tam sayılardan 3’ün katları çıkarılıyor. Kalan sayıların toplamı kaçtır?|−8|−17;−9;−3;5|Tüm aralık 17 sayıdır ve ortalaması −1’dir. Çıkarılan −9, −6, −3, 0, 3 ve 6 toplamı −9 olduğundan kalan −17−(−9)=−8 olur.
fractions|Orta|Bir doyum ölçümünde deponun 3/8’i dolu görülüyor. Depodaki suyun 2/5’i kullanılıyor ve depoya kapasitesinin 1/4’ü kadar su ekleniyor. Son doluluk kaçtır?|19/40|11/40;3/10;1/2;23/40|Başlangıcın 3/5’i kalır, bu da kapasitenin 9/40’ıdır. Eklenen 10/40 ile toplam 19/40 olur.
radicals|Orta|Kenar uzunlukları √98 cm ve √32 cm olan bir dikdörtgenin alanı kaç santimetrekaredir?|56|14;28;42;64|Kökler 7√2 ve 4√2’dir. Alan bunların çarpımı olan 56’dır.
exponents|Orta|8⁴ × 25³ ÷ 10⁶ işleminin sonucu kaçtır?|64|16;32;128;256|8⁴=2¹² ve 25³=5⁶. Payda 2⁶×5⁶ olduğundan sonuç 2⁶=64.
divisibility|Orta|6a3 biçimindeki üç basamaklı sayı 9’a bölündüğünde 5 kalanını veriyor. a kaçtır?|5|2;3;6;8|Rakamlar toplamı 9+a’dır. 9’a bölümden kalan a’nın 9’a bölümünden kalandır. Rakamlar içinde yalnız 5 bu koşulu sağlar.
absolutevalue|Orta|Sayı doğrusunda −3’e olan uzaklığı 5’ten küçük, 1’e olan uzaklığı 2’den büyük kaç tam sayı vardır?|6|2;3;4;5|İlk koşul −8<x<2, adaylar −7’den 1’e kadardır. İkinci koşul x<−1 veya x>3 verir. Kesişimden −7,−6,−5,−4,−3,−2 gelir.
factorization|Orta|x+y=11 ve xy=24 ise (x−y)² kaçtır?|25|13;49;73;97|(x−y)²=(x+y)²−4xy=121−96=25.
equations|Orta|Bir sayının dört katından 7 çıkarıldığında, sayının iki katına 19 eklenerek bulunan sonuçla aynı değer elde ediliyor. Sayı kaçtır?|13|6;11;17;26|4x−7=2x+19, dolayısıyla 2x=26 ve x=13.
inequalities|Orta|Bir aracı kiralamanın sabit bedeli 480 TL, yol bedeli kilometre başına 9 TL’dir. Toplam bedel 700 TL’yi geçmeyecekse en fazla kaç tam kilometre gidilebilir?|24|20;23;25;27|Yol için 220 TL kalır. 9×24=216 TL sığar ancak 9×25=225 TL sınırı aşar.
ratio|Orta|Bir arşivin X ve Y raflarındaki kutuların sayısı 5:8 oranındadır. Y’den X’e 6 kutu aktarılınca raflardaki kutu sayıları eşitleniyor. Başta Y rafında kaç kutu vardı?|32|18;24;30;40|5k+6=8k−6 olduğundan 3k=12 ve k=4. Y rafında 8k=32 kutu vardı.
percent|Orta|Bir lambanın maliyeti 160 TL’dir. Satıcı etiketi maliyetin %50 fazlası olarak belirleyip etiket fiyatına %25 indirim yapıyor. Maliyete göre kâr yüzdesi nedir?|12,5|5;10;15;25|Etiket 240 TL, indirimli satış 180 TL. 20 TL kâr, maliyetin 20/160=%12,5’idir.
mixture|Orta|Tuz oranları kütlece %12 ve %30 olan iki karışımdan toplam 90 g alınarak %22’lik bir karışım hazırlanıyor. %30’luk karışımdan kaç gram alınır?|50|35;40;45;60|Yoğun karışımdan x gram için 0,30x+0,12(90−x)=19,8 yazılır. 0,18x=9, x=50.
motion|Zor|İki bisikletçi 84 km uzaklıktaki iki noktadan birbirine doğru aynı anda çıkıyor. Hızları 14 ve 21 km/sa. Yavaş bisikletçi ilk bir saat sonunda 20 dakika mola verip sürüşe dönüyor. Başlangıçtan kaç dakika sonra karşılaşırlar?|152|144;148;156;164|Molanın yol kaybı 14×1/3=14/3 km. 35t−14/3=84, buradan t=38/15 saat, yani 152 dakika bulunur.
age|Orta|İki kardeşin yaşları 3:5 oranındadır. Dört yıl sonra yaşları 5:7 oranında olacaktır. Büyük kardeş bugün kaç yaşındadır?|10|8;12;14;20|(3k+4)/(5k+4)=5/7. 21k+28=25k+20, dolayısıyla k=2 ve büyük kardeş 10 yaşında.
sets|Orta|28 kişiden 17’si öykü, 15’i deneme okur. Her ikisini okuyan 9 kişi ise iki türden de okumayan kaç kişidir?|5|3;4;6;9|En az birini okuyan 17+15−9=23 kişi. 28−23=5 kişi iki türden de okumuyor.
statistics051|Orta|Altı tartımın ortalaması 19 g’dır. En düşük 11 g ve en yüksek 31 g ölçümleri çıkarılırsa kalanların ortalaması kaç gramdır?|18|15;16;17;21|Tüm toplam 114 g, çıkarılan toplam 42 g. Kalan 72 g dört ölçüme bölünür; ortalama 18 g.
probability051|Orta|Bir kutudaki 3 mavi ve 4 gri boncuktan geri koymadan iki boncuk seçiliyor. İkisinin de gri olma olasılığı nedir?|2/7|1/7;3/7;8/21;4/7|İlk gri olasılığı 4/7, ilk griyse ikinci gri 3/6. Çarpım 12/42=2/7.
combination051|Orta|6 adaydan üç kişilik bir kurul seçilecektir. Ece ve Bora’dan en az biri kurulda bulunmalıdır. Kaç farklı kurul seçilebilir?|16|8;12;14;20|Tüm üçlüler C(6,3)=20. İkisini de içermeyen C(4,3)=4 üçlü çıkarılır, 16 kalır.
quad062|Orta|Bir yamuğun alanı 180 cm², yüksekliği 12 cm ve kısa tabanı uzun tabanından 8 cm kısadır. Uzun taban kaç santimetredir?|19|15;17;21;23|Tabanların toplamı 2×180/12=30 cm. Toplamı 30, farkı 8 olan iki değerin büyüğü 19 cm’dir.
angles062|Orta|Bir üçgenin iki iç açısı 2:3 oranında ve bu iki açının toplamı üçüncü açıdan 20° fazladır. Bu iki açıdan küçük olanı kaç derecedir?|40|32;36;45;50|İki açının toplamı S ise S+(S−20)=180 olur. S=100°. Küçük açı 100×2/5=40°.
pythagoras|Orta|Bir dikdörtgenin köşegeni 29 cm ve kısa kenarı 20 cm’dir. Çevresi kaç santimetredir?|82|78;80;84;88|Uzun kenar √(29²−20²)=√441=21 cm. Çevre 2(20+21)=82 cm.
`);

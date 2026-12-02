// V0.6.0: original calculation and Turkish passage/meaning content. Existing official URLs are topic references, not official question publications.
const mathRows060=[
 [
  "fractions",
  "Bir atölyedeki 84 metre kumaşın 2/7'si perdeye, başlangıç miktarının 1/4'ü mindere ayrılıyor. Ayrılmayan kumaş kaç metredir?",
  "39",
  "21|24|33|45",
  "84−84×2/7−84×1/4=39.",
  "Orta"
 ],
 [
  "ratio",
  "Bir kutudaki mavi ve yeşil boncukların sayıları 5:8 oranındadır. Yeşiller mavilerden 18 fazla olduğuna göre toplam boncuk sayısı kaçtır?",
  "78",
  "48|54|72|96",
  "3 pay 18 ise bir pay 6; 13×6=78.",
  "Orta"
 ],
 [
  "percent",
  "Bir hizmetin 800 TL olan bedeli önce %15 yükseliyor, ardından yeni bedelden %10 düşülüyor. Son bedel kaç TL?",
  "828",
  "810|820|840|920",
  "800×1,15×0,90=828; yüzdeler aynı tabana uygulanmaz.",
  "Orta"
 ],
 [
  "equations",
  "Bir terazinin iki kefesinde sırasıyla üç özdeş kutu ve 14 kg, beş özdeş kutu ve 2 kg vardır. Terazi dengedeyse bir kutu kaç kg?",
  "6",
  "4|5|7|8",
  "3x+14=5x+2; 2x=12.",
  "Kolay"
 ],
 [
  "integers",
  "Bir maden asansörü deniz seviyesinin 18 metre altından 35 metre yukarı çıkıp 12 metre aşağı iniyor. Son konumu deniz seviyesinin kaç metre üstündedir?",
  "5",
  "-5|7|17|29",
  "−18+35−12=5.",
  "Kolay"
 ],
 [
  "exponents",
  "Aynı tabanlı 3⁵ ve 3² ifadelerinin bölümünün iki katı kaçtır?",
  "54",
  "18|27|81|162",
  "3⁵/3²=3³=27; iki katı 54.",
  "Kolay"
 ],
 [
  "divisibility",
  "4a2 üç basamaklı sayısı 9 ile tam bölünebiliyorsa a yerine hangi rakam yazılmalıdır?",
  "3",
  "0|2|6|9",
  "4+a+2=9 olmalıdır; a=3.",
  "Kolay"
 ],
 [
  "gcdlcm",
  "Bir bakım ekibi A cihazını 18 günde, B cihazını 24 günde bir kontrol ediyor. Bugün iki kontrol birden yapıldığına göre sonraki ortak kontrol kaç gün sonra?",
  "72",
  "42|48|54|144",
  "18=2×3², 24=2³×3; EKOK=2³×3²=72.",
  "Orta"
 ],
 [
  "absolutevalue",
  "Sayı doğrusunda 4'e uzaklığı 9 olan iki tam sayının toplamı kaçtır?",
  "8",
  "-8|0|9|18",
  "4−9=−5 ve 4+9=13; toplam 8.",
  "Kolay"
 ],
 [
  "geometryarea",
  "24 m uzunluğunda ve 18 m genişliğinde dikdörtgen bahçenin içinden her kenara bitişik 2 m genişliğinde şerit ayrılıyor. Ortada kalan dikdörtgenin alanı kaç m²?",
  "280",
  "252|320|352|432",
  "İç boyutlar 20 ve 14; alan 280.",
  "Orta"
 ],
 [
  "circle",
  "Yarıçapı 10 cm olan dairenin merkezinden 72 derecelik sektör çıkarılıyor. Kalan alanın π katsayısı kaçtır?",
  "80",
  "20|64|90|100",
  "72/360=1/5; kalan 4/5×100π.",
  "Orta"
 ],
 [
  "motion",
  "Bir araç 48 km'yi 40 dakikada, sonraki 72 km'yi 80 dakikada tamamlıyor. Tüm yolun ortalama sürati kaç km/sa?",
  "60",
  "54|64|72|90",
  "120 km, toplam 120 dakika=2 saat; 60 km/sa.",
  "Orta"
 ],
 [
  "officialCharts",
  "Bir kurumun üç aylık başvuru sayıları 120, 150 ve 180'dir. İlk ay, üç aylık toplamın yüzde kaçına karşılık gelir? (En yakın tam sayı.)",
  "27",
  "24|30|33|40",
  "120/450×100≈26,67; yuvarlayınca 27.",
  "Orta"
 ],
 [
  "logicOrder",
  "Pelin, Can ve Deniz sırayla üç ayrı gün sunum yapacak. Pelin Can'dan önce, Deniz Pelin'den sonra sunum yapıyor. Kaç farklı sıralama mümkündür?",
  "2",
  "1|3|4|6",
  "Pelin ilk; Can ile Deniz kendi aralarında iki şekilde sıralanır.",
  "Orta"
 ],
 [
  "sets",
  "Bir kulüpte 32 kişi yüzme, 27 kişi satranç kursuna katılıyor. Her ikisine 11 kişi katıldığına göre en az birine katılan kaç farklı kişi vardır?",
  "48",
  "37|43|59|70",
  "Birleşim=32+27−11=48.",
  "Kolay"
 ],
 [
  "radicals",
  "Alanı 98 cm² olan bir karenin kenar uzunluğunun √2 katsayısı kaçtır?",
  "7",
  "4|5|9|14",
  "√98=√(49×2)=7√2.",
  "Kolay"
 ],
 [
  "age",
  "İki kardeşin bugünkü yaş toplamı 42, yaş farkı 8'dir. Küçük kardeş üç yıl sonra kaç yaşında olur?",
  "20",
  "17|21|24|28",
  "Küçük=(42−8)/2=17; üç yıl sonra 20.",
  "Kolay"
 ],
 [
  "work",
  "Bir pompa depoyu 8 saatte dolduruyor, tahliye vanası dolu depoyu 24 saatte boşaltıyor. İkisi açıkken boş depo kaç saatte dolar?",
  "12",
  "6|10|16|32",
  "Net saatlik dolum 1/8−1/24=1/12.",
  "Orta"
 ],
 [
  "mixture",
  "Kütlece %20 şekerli 300 g sıvıya 100 g %40 şekerli sıvı ekleniyor. Karışımın şeker yüzdesi kaç olur?",
  "25",
  "22|28|30|35",
  "60+40=100 g şeker; 100/400×100=25.",
  "Orta"
 ],
 [
  "inequalities",
  "Bir etkinlikte sabit gider 240 TL, kişi başı maliyet 35 TL'dir. Bütçe 800 TL'yi geçmeyecekse en çok kaç kişi katılabilir?",
  "16",
  "14|15|17|22",
  "35n≤560; n≤16.",
  "Orta"
 ],
 [
  "factorization",
  "x+y=11 ve xy=24 ise x²+y² kaçtır?",
  "73",
  "49|97|121|169",
  "(x+y)²−2xy=121−48=73.",
  "Orta"
 ],
 [
  "triangleSimilarity",
  "Benzer iki üçgenin karşılıklı kenarları 6:10 oranındadır. Küçük üçgenin alanı 54 cm² ise büyük üçgenin alanı kaç cm²?",
  "150",
  "90|120|135|180",
  "Alan oranı (6/10)²=9/25; 54×25/9=150.",
  "Orta"
 ],
 [
  "pythagoras",
  "Bir duvara dayanan 17 m merdivenin ayağı duvardan 8 m uzaktadır. Ucu yerden kaç metre yüksektedir?",
  "15",
  "9|12|16|25",
  "√(17²−8²)=√225=15.",
  "Kolay"
 ],
 [
  "triangleInequality",
  "İki kenarı 7 ve 12 cm olan üçgenin üçüncü kenarı tam sayıysa kaç farklı uzunluk alabilir?",
  "13",
  "11|12|14|15",
  "5<x<19; 6'dan 18'e 13 değer.",
  "Orta"
 ],
 [
  "counting051",
  "Bir menüde 4 çorba, 6 ana yemek, 3 tatlı var. Tatlı alınmayacak veya yalnızca bir tatlı alınacaksa bir çorba ve bir ana yemek içeren kaç farklı menü vardır?",
  "96",
  "24|48|72|120",
  "Tatlı için 4 seçenek (almamak dahil); 4×6×4=96.",
  "Orta"
 ],
 [
  "permutation051",
  "Beş farklı kitap bir rafa diziliyor. İki belirli kitap rafın iki ucunda olacaksa kaç farklı diziliş vardır?",
  "12",
  "6|20|24|60",
  "Uçlar 2!, ortadaki üç kitap 3!; 2×6=12.",
  "Orta"
 ],
 [
  "combination051",
  "Sekiz kişilik ekipten üç kişilik bir grup seçilecektir. Belirli iki kişiden en az biri grupta bulunacaksa kaç grup seçilebilir?",
  "36",
  "20|28|40|56",
  "C(8,3)−C(6,3)=56−20=36.",
  "Zor"
 ],
 [
  "probability051",
  "Bir torbadaki 12 eş olasılıklı fişin 5'i kırmızı, 3'ü sarı, kalanı mavidir. Rastgele çekilen fişin mavi olmama olasılığı 12'de kaçtır?",
  "8",
  "4|5|7|9",
  "Mavi olmayan 5+3=8 fiş vardır; 8/12.",
  "Kolay"
 ],
 [
  "statistics051",
  "Altı ölçümün ortalaması 18'dir. Ölçümlerden biri 12 yerine yanlışlıkla 30 kaydedilmişse gerçek ortalama kaçtır?",
  "15",
  "12|16|18|21",
  "Yanlış toplam 108; 18 çıkarılır, 90/6=15.",
  "Orta"
 ],
 [
  "polygons051",
  "Bir düzgün çokgenin dış açısı 24 derece ise köşegen sayısı kaçtır?",
  "90",
  "60|75|105|120",
  "Kenar sayısı 360/24=15; 15×12/2=90.",
  "Orta"
 ],
 [
  "fractions",
  "Bir tankın 5/6'sı doluyken 14 litre boşaltılıyor ve tankın yarısı dolu kalıyor. Tankın kapasitesi kaç litredir?",
  "42",
  "28|35|56|84",
  "5/6−1/2=1/3; 1/3 kapasite 14 litre.",
  "Orta"
 ],
 [
  "ratio",
  "1:25000 ölçekli bir haritada iki nokta arası 8 cm ölçülüyor. Gerçek uzaklık kaç metredir?",
  "2000",
  "200|500|1250|20000",
  "8×25000 cm=200000 cm=2000 m.",
  "Kolay"
 ],
 [
  "percent",
  "Bir ürün 540 TL'ye satıldığında maliyet üzerinden %20 kâr ediliyor. Maliyetin 30 TL altında satılırsa yeni satış bedeli kaç TL?",
  "420",
  "400|432|450|510",
  "Maliyet 540/1,2=450; 450−30=420.",
  "Orta"
 ],
 [
  "equations",
  "Bir depoda 36 kutunun bir bölümü 4, geri kalanı 7 kilogramdır. Toplam ağırlık 204 kg olduğuna göre 7 kilogramlık kaç kutu vardır?",
  "20",
  "12|16|24|28",
  "4(36−x)+7x=204; 3x=60.",
  "Orta"
 ],
 [
  "integers",
  "Bir oyunda her doğru hamle 7 puan, yanlış hamle −4 puan getiriyor. 9 doğru ve 6 yanlış hamle yapan oyuncunun puanı kaçtır?",
  "39",
  "15|27|51|87",
  "9×7−6×4=39.",
  "Kolay"
 ],
 [
  "divisibility",
  "100'den büyük, 140'tan küçük, hem 4 hem 6 ile bölünebilen kaç tam sayı vardır?",
  "3",
  "2|4|5|6",
  "EKOK 12; 108,120,132.",
  "Orta"
 ],
 [
  "gcdlcm",
  "48 ve 60 cm uzunluğundaki iki çıta hiç artmayacak biçimde eşit uzunluklu en büyük parçalara ayrılırsa toplam kaç parça elde edilir?",
  "9",
  "5|7|10|12",
  "EBOB=12; 48/12+60/12=9.",
  "Orta"
 ],
 [
  "absolutevalue",
  "|2x−6|=14 eşitliğini sağlayan tam sayıların çarpımı kaçtır?",
  "-40",
  "-20|-10|20|40",
  "2x−6=14 veya −14; x=10 veya −4; çarpım −40.",
  "Orta"
 ],
 [
  "geometryarea",
  "Bir dikdörtgenin çevresi 70 cm, uzun kenarı kısa kenarından 9 cm fazladır. Alanı kaç cm²?",
  "286",
  "208|252|306|350",
  "Kenarlar (35−9)/2=13 ve 22; 13×22.",
  "Orta"
 ],
 [
  "motion",
  "Bir bisikletli 18 km/sa süratle 20 dakika gidiyor, 10 dakika mola veriyor. Başlangıçtan mola sonuna kadar ortalama sürati kaç km/sa?",
  "12",
  "9|15|18|24",
  "Yol 6 km; geçen süre yarım saat; 12 km/sa.",
  "Orta"
 ],
 [
  "sets",
  "Bir sınıfta 40 öğrencinin 25'i İngilizce, 18'i Almanca biliyor, 6'sı ikisini de bilmiyor. İki dili de bilen kaç öğrenci vardır?",
  "9",
  "3|6|12|15",
  "Birleşim 34; kesişim 25+18−34=9.",
  "Orta"
 ],
 [
  "age",
  "Bir yetişkinin yaşı yeğeninin yaşının 4 katıdır. On altı yıl sonra yetişkinin yaşı yeğeninin yaşının 2 katı olacaktır. Yetişkin bugün kaç yaşındadır?",
  "32",
  "16|24|40|48",
  "4x+16=2(x+16); x=8, yetişkin 32.",
  "Orta"
 ],
 [
  "work",
  "Bir işin 3/8'i 6 saatte tamamlanıyor. Aynı hızla çalışılırsa kalan bölüm kaç saatte biter?",
  "10",
  "8|9|12|16",
  "Bir pay 2 saat; kalan 5 pay 10 saat.",
  "Kolay"
 ],
 [
  "mixture",
  "Kütlece %30 tuzlu 250 g çözeltiden yalnız su buharlaşıyor. Tuz oranı %50 olduğunda kaç gram su buharlaşmıştır?",
  "100",
  "50|75|125|150",
  "Tuz 75 g sabit; yeni toplam 150 g; kayıp 100 g.",
  "Orta"
 ],
 [
  "inequalities",
  "Bir öğrenci üç denemede 58, 64 ve x net yapıyor. Ortalama en az 65 olacaksa x'in en küçük tam sayı değeri kaçtır?",
  "73",
  "65|68|70|75",
  "58+64+x≥195; x≥73.",
  "Orta"
 ],
 [
  "factorization",
  "Bir karenin kenarı x+4 cm, diğerinin x−4 cm'dir. Alan farkı 192 cm² ise x kaçtır?",
  "12",
  "8|10|16|24",
  "(x+4)²−(x−4)²=16x=192.",
  "Orta"
 ],
 [
  "pythagoras",
  "Bir dikdörtgenin köşegeni 25 cm, kısa kenarı 7 cm ise uzun kenarı kaç cm?",
  "24",
  "18|20|22|32",
  "√(625−49)=24.",
  "Kolay"
 ],
 [
  "combination051",
  "Yedi farklı fidan arasından ikisi seçiliyor. Seçilecek fidanlardan biri kesinlikle çam olarak adlandırılan tek fidansa kaç farklı ikili vardır?",
  "6",
  "5|7|12|21",
  "Çam sabit; kalan 6 fidandan biri seçilir.",
  "Kolay"
 ],
 [
  "probability051",
  "1'den 15'e kadar numaralanmış eş olasılıklı kartlardan biri çekiliyor. 3'ün veya 5'in katı olan kaç kart vardır?",
  "7",
  "5|6|8|9",
  "5+3−1=7; ortak 15 bir kez sayılır.",
  "Orta"
 ],
 [
  "statistics051",
  "Bir veri grubunun ortancası 14'tür: 4, 9, x, 18, 23. x'in değeri kaçtır?",
  "14",
  "9|12|16|18",
  "Sıralı beş sayının üçüncüsü ortancadır.",
  "Kolay"
 ]
];
const turkishRows060=[
 [
  "paragraph",
  "Bu parçanın temel düşüncesi hangisidir?",
  "Sürekli küçük bakım, büyük onarımları azaltabilir.",
  "Her makine aynı sıklıkta değiştirilmelidir.|Bakım yalnızca bozulma sonrasında yapılır.|Yeni araçlar hiç bakım gerektirmez.|Bakımın amacı yalnızca görüntüyü düzeltmektir.",
  "Bakımın arızayı önlemesi örnekle açıklanıyor.",
  "Orta",
  "Bir seramik atölyesi fırını yalnızca arıza çıktığında kontrol ederdi. Yeni sorumlu, her haftanın sonunda küçük bir kontrol listesi uygulamaya başladı. Yıl sonunda üretim daha az kesintiye uğradı; büyük tamirlerin bir bölümü henüz sorun büyümeden önlenmişti."
 ],
 [
  "paragraph",
  "Parçadan kesin olarak hangisi çıkarılabilir?",
  "Tasarım, kullanıcıların gözlemleriyle değiştirilmiştir.",
  "Bütün kullanıcılar aynı öneriyi vermiştir.|Yeni tabela öncekiyle aynı yerde kalmıştır.|Tasarımın maliyeti yarıya düşmüştür.|Tabelalar tamamen kaldırılmıştır.",
  "Gözlem ve kullanıcı geri bildirimi değişikliğin nedenidir.",
  "Kolay",
  "Küçük bir müzede ziyaretçiler çıkışı bulmakta zorlanıyordu. Görevliler birkaç gün yürüyüş yönlerini not edip ziyaretçilere tabelaların anlaşılır olup olmadığını sordular. Sonra okları göz hizasına yerleştirdiler."
 ],
 [
  "paragraphStructure",
  "Bu parçada hangi anlatım yolu öne çıkar?",
  "İki yöntemin sonuçlarını karşılaştırma",
  "Bir kişinin dış görünüşünü betimleme|Bir olayın kahramanlarını konuşturma|Bir terimi sözlük biçiminde tanımlama|Bir düşünceyi sayısal verilerle kanıtlama",
  "Eski ve yeni düzenin farkı anlatılıyor.",
  "Orta",
  "Eskiden fidanlıkta aynı tür bitkiler ayrı ayrı raflara dağıtılıyordu. Yeni düzende türler bir araya getirildi. İlk yöntemde boş alanlar daha kolay dolduruluyor, ikinci yöntemde ise bitkilerin bulunması kolaylaşıyordu."
 ],
 [
  "paragraph",
  "Yazar hangi tutumu eleştirmektedir?",
  "Bir sonucu koşullarını incelemeden genelleştirmeyi",
  "Sonuçları not etmeyi|Farklı ölçümler yapmayı|Deneyi yeniden uygulamayı|İhtiyatlı yorum yapmayı",
  "Tek denemeden herkes için geçerli sonuç çıkarmak eleştiriliyor.",
  "Orta",
  "Bir araştırmacı tek bir bahçede yetişen domateslerin boyuna bakarak yöntemin bütün bölgelerde aynı sonucu vereceğini söyleyemez. Toprak, hava ve bakım koşulları değiştiğinde sonuç da değişebilir. Bir gözlem başlangıçtır, kesin hüküm değildir."
 ],
 [
  "paragraph",
  "Metinde hangisinden söz edilmemiştir?",
  "Atölyenin yıllık kira bedelinden",
  "Katılımcıların deneyiminden|Araçların paylaşılmasından|Çalışma saatlerinden|Küçük gruplardan",
  "Kira bedeli hakkında bilgi bulunmuyor.",
  "Kolay",
  "Hafta içi akşamları açılan bir ahşap atölyesinde yeni başlayanlar üçer kişilik gruplara ayrılıyor. Bir ustanın gözetiminde ortak araçları kullanıyorlar. Daha deneyimli katılımcılar, ilk haftalarda yeni gelenlere yardımcı oluyor."
 ],
 [
  "paragraph",
  "Bu parçaya en uygun başlık hangisidir?",
  "Notların İkinci İşlevi",
  "Bir Defterin Fiyatı|Kalem Üretimi|Hızlı Okuma Teknikleri|Sınav Tarihleri",
  "Notlar yalnız hatırlamak değil, düşünceyi sınamak için kullanılıyor.",
  "Orta",
  "Not almak yalnızca daha sonra unutulan bilgiyi bulmaya yaramaz. Bir düşünceyi kâğıda geçirirken hangi noktalarda açıklama eksik kaldığını fark ederiz. Böylece not, belleğin desteği olduğu kadar düşüncenin denetim aracına dönüşür."
 ],
 [
  "paragraph",
  "Metne göre üreticinin kararını belirleyen unsur nedir?",
  "Müşterinin ürünü hangi koşulda kullandığı",
  "Ürünün renginin modaya uygunluğu|Rakibin reklam bütçesi|Paket üzerindeki yazının büyüklüğü|Üretim yerinin uzaklığı",
  "Kullanım ortamı gözlemi, ambalaj değişikliğine yol açıyor.",
  "Kolay",
  "Bir içecek üreticisi ambalajının taşınırken açıldığını fark etti. Laboratuvarda kapak sağlam görünüyordu. Ancak çantada başka eşyalarla sıkıştığında kapak gevşiyordu. Yeni kapak, bu gündelik koşul göz önünde tutularak geliştirildi."
 ],
 [
  "paragraphStructure",
  "Parçanın anlatımında hangi düşünceyi geliştirme yolu kullanılmıştır?",
  "Benzetme",
  "Tanık gösterme|Sayısal veri kullanma|Tanımlama|Alıntılama",
  "Bilgi düzeni ile çekmece arasında benzerlik kuruluyor.",
  "Kolay",
  "Düzenlenmemiş bilgi, içine her şeyin gelişigüzel bırakıldığı bir çekmeceye benzer. Gereken parça orada olsa bile bulmak zaman alır. Bilgileri ilişkilerine göre gruplamak ise çekmecenin bölmelerini düzenlemek gibidir."
 ],
 [
  "paragraph",
  "Bu parçadan aşağıdakilerden hangisine ulaşılabilir?",
  "Bir işin görünmeyen aşamaları sonucunu etkileyebilir.",
  "Paketleme her üretimde gereksizdir.|Son ürün hazırlık olmadan oluşturulabilir.|Her aşama eşit sürede tamamlanır.|Kalite yalnızca son kontrolde belirlenir.",
  "Hazırlık ve ölçüm sonucun ön koşulu olarak vurgulanıyor.",
  "Orta",
  "Bir cam ustasının şekillendirdiği son ürün birkaç dakikada ortaya çıkıyor gibi görünür. Oysa fırının ayarlanması, malzemenin hazırlanması ve sıcaklığın izlenmesi daha önce başlamıştır. Sonucun başarısı, izleyicinin görmediği bu aşamalara da bağlıdır."
 ],
 [
  "paragraph",
  "Yazarın önerisi hangisidir?",
  "Geri bildirimi somut bir davranışla ilişkilendirmek",
  "Her eleştiriyi kişiliğe yöneltmek|Başarısızlıkları gizlemek|Yalnızca olumlu yorum yapmak|Önerileri olabildiğince belirsiz bırakmak",
  "Somut örneğin geri bildirimi anlaşılır kıldığı belirtiliyor.",
  "Orta",
  "Birine 'daha dikkatli ol' demek çoğu zaman yeterli değildir. Hangi işlemde neyin gözden kaçtığını belirtmek, sonraki denemede neyi değiştireceğini anlamasına yardım eder. Geri bildirim, davranışa işaret ettiğinde uygulanabilir olur."
 ],
 [
  "paragraph",
  "Parçada hangi durumun nedeni açıklanmıştır?",
  "Bir serginin daha az eserle yeniden düzenlenmesi",
  "Serginin tamamen kapanması|Giriş ücretinin artırılması|Yeni bir müzenin açılması|Eserlerin başka şehre gönderilmesi",
  "Ziyaretçilerin eserleri aceleyle görmesi düzenleme nedenidir.",
  "Kolay",
  "Bir serginin ilk düzeninde çok sayıda eser dar bir alanda gösteriliyordu. Ziyaretçiler çoğunu yalnızca birkaç saniye inceleyebiliyordu. Düzenleyiciler, her eserin yanında düşünmeye ayrılan zamanı artırmak için sergideki eser sayısını azalttı."
 ],
 [
  "paragraphStructure",
  "Bu metnin anlatımında aşağıdakilerden hangisi vardır?",
  "Bir durumun neden ve sonucunun açıklanması",
  "Kişileştirme yoluyla doğa anlatımı|İki kahramanın karşılıklı konuşması|Bilimsel bir kavramın matematiksel ispatı|Bir yerin ayrıntılı fiziksel betimlemesi",
  "Etiketlemenin neden yapıldığı ve sonucu açıklanıyor.",
  "Orta",
  "Bir arşivde benzer isimli dosyalar zaman zaman karışıyordu. Her dosyaya benzersiz bir kayıt numarası verilince arama sırasında isimlerin benzerliğinden kaynaklanan hatalar azaldı."
 ],
 [
  "paragraph",
  "Yazarın yakındığı durum hangisidir?",
  "Bir çalışmayı yalnızca görünen sonuca bakarak değerlendirmek",
  "Bir çalışmanın hazırlık aşamalarını incelemek|Sonuçları karşılaştırmak|Uzun süren çalışmalara zaman ayırmak|Süreçteki hataları kaydetmek",
  "Görünmeyen emek göz ardı ediliyor.",
  "Orta",
  "Bir bahçenin bugünkü görünümüne bakıp bahçıvanın yalnız bu hafta çalıştığını sananlar oluyor. Oysa toprağın aylar önce hazırlanması ve mevsim boyunca yapılan küçük müdahaleler o görünümü oluşturuyor. Sonuç tek başına emeğin süresini anlatmaz."
 ],
 [
  "paragraph",
  "Metindeki 'ölçülebilir hedef' örneği hangisidir?",
  "Her gün on dakika sesli okumak",
  "Daha başarılı olmak|Bir gün iyi okumak|Yetenekli biri olmak|Çok daha fazla ilerlemek",
  "Süre ve sıklık belirtilen hedef gözlenebilir.",
  "Kolay",
  "Bir dil öğrenme hedefinin gerçekleşip gerçekleşmediğini görmek için onu gözlenebilir bir davranışa dönüştürmek gerekir. 'Daha iyi okuyacağım' yerine 'her gün on dakika sesli okuyacağım' diyen kişi neyi yapıp yapmadığını belirleyebilir."
 ],
 [
  "paragraph",
  "Bu parçanın ana düşüncesi hangisidir?",
  "Alternatif bir çözüm, değişen koşullara uyumu kolaylaştırır.",
  "Tek bir plan her koşulda yeterlidir.|Plan yapmamak daha güvenlidir.|Yalnız uzun vadeli planlar işe yarar.|Değişiklikler her zaman önlenebilir.",
  "Yedek plan beklenmeyen koşula uyumu sağlıyor.",
  "Orta",
  "Bir açık hava etkinliği hazırlanırken ekip, yağmur ihtimali için kapalı bir mekân da belirledi. Etkinlik günü hava değiştiğinde programı iptal etmek yerine o mekâna taşıdılar. İlk plan değişmiş olsa da amaç gerçekleşti."
 ],
 [
  "paragraph",
  "Parçada aşağıdakilerden hangisine değinilmiştir?",
  "Saklama koşullarının ürün seçimini etkilediğine",
  "Ürünlerin aynı fiyatta olduğuna|Bütün ürünlerin ithal edildiğine|Satıcının günlük kazancına|Pazarın yıllık ziyaretçi sayısına",
  "Evdeki serin saklama alanı seçim nedenidir.",
  "Kolay",
  "Bir pazardan meyve alan aile, yalnız lezzete göre karar vermiyordu. Evdeki serin saklama alanının sınırlı olduğunu düşünerek çabuk tüketilecek meyveden az, daha uzun süre dayanabilenlerden fazla satın aldı."
 ],
 [
  "paragraphStructure",
  "Parçanın anlatımında hangi yöntem baskındır?",
  "Örnek üzerinden bir düşünceyi açıklama",
  "Bir tartışmada kişiye saldırma|Tarihsel gelişmeleri yıl sırasıyla sıralama|Bir kavramı başka dilden çevirme|Bir olayın mekânını ayrıntılı betimleme",
  "Soyut kural, prova yapan ekiple somutlaştırılıyor.",
  "Orta",
  "Hazırlık sırasında hata bulmak, uygulama sırasında hata bulmaktan daha az maliyetli olabilir. Örneğin bir tiyatro ekibi, prova sırasında bir dekorun geçişi engellediğini fark ederse sahne açılmadan düzeni değiştirebilir."
 ],
 [
  "paragraph",
  "Metne göre bir soru sormanın yararı nedir?",
  "Anlaşılmayan noktayı belirginleştirmek",
  "Her tartışmayı sona erdirmek|Dinlemeyi gereksiz kılmak|Karşı tarafı susturmak|Bütün bilgileri doğrulamadan kabul etmek",
  "Sorular eksik veya belirsiz kısmı görünür kılar.",
  "Kolay",
  "Bir açıklamayı dinledikten sonra soru sormak, dinlemediğimiz anlamına gelmez. Bazen tam tersine, anlatılanı hangi noktaya kadar anladığımızı ve nerede açıklamaya ihtiyaç duyduğumuzu gösterir."
 ],
 [
  "paragraph",
  "Parçadaki düşünceyle hangisi çelişir?",
  "Bir hata görülmemesi, sürecin mutlaka kusursuz olduğunu kanıtlar.",
  "Sorunlar kaydedilerek incelenebilir.|Gözlem koşulları sonuçları etkileyebilir.|Kontrol sıklığı gözden geçirilebilir.|Hata olasılığı bütünüyle yok sayılamaz.",
  "Hatanın gözlenmemesi kusursuzluk kanıtı sayılmıyor.",
  "Orta",
  "Bir işletmede uzun süre sorun raporu gelmemesi, hiç sorun olmadığı anlamına gelmeyebilir. Bildirim kanalı kullanılmıyor veya kontroller seyrek yapılıyor olabilir. Bu nedenle raporların sayısı kadar nasıl toplandığını da incelemek gerekir."
 ],
 [
  "paragraph",
  "Bu parçadan hangi yargı çıkarılabilir?",
  "Önceden yapılan düzenleme sonraki iş yükünü azaltabilir.",
  "Arşivdeki bütün belgeler silinmiştir.|Etiketler yalnızca yeni belgelerde kullanılmıştır.|Arşiv her gün aynı saatte kapanmaktadır.|Kayıtların düzenlenmesi aramayı yavaşlatmıştır.",
  "Başlangıçtaki düzenleme ileride arama süresini düşürüyor.",
  "Kolay",
  "Bir kurumda eski dosyalar konu ve tarihe göre yeniden düzenlendi. Bu çalışma ilk haftalarda ek zaman gerektirdi. Sonraki aylarda eski yazıları bulmak daha kısa sürdü ve aynı iş için tekrar tekrar araştırma yapılması azaldı."
 ],
 [
  "sentenceMeaning",
  "Hangisinde gerçekleşmesi bir koşula bağlanmış bir yargı vardır?",
  "Listeler zamanında gelirse kayıtları akşam tamamlarız.",
  "Listeler sabah masaya ulaştı.|Kayıtlar geçen hafta tamamlandı.|Akşam toplantısına üç kişi geldi.|Dosyaları alfabetik sıraya koydum.",
  "'-irse' koşulu yerine gelirse kayıt tamamlanacaktır.",
  "Kolay"
 ],
 [
  "sentenceMeaning",
  "Hangisi bir amaç-sonuç cümlesidir?",
  "Kitapları nemden korumak için kutuya silika jel koydu.",
  "Kutuda nem biriktiği için kitaplar zarar gördü.|Kutuyu taşıdıktan sonra kapıyı kapattı.|Kitapları masanın üstüne bıraktı.|Kutunun kapağı açık kalmıştı.",
  "'Korumak için' yapılan işlemin amacını bildirir.",
  "Kolay"
 ],
 [
  "sentenceMeaning",
  "Hangisinde karşılaştırma yapılmıştır?",
  "İkinci taslak, ilkine göre daha anlaşılır.",
  "Taslak bugün tamamlandı.|Yazar başlığı yeniden yazdı.|Metin üç bölümden oluşuyor.|Taslağı dosyaya ekledik.",
  "'İlkine göre daha' iki taslağı karşılaştırır.",
  "Kolay"
 ],
 [
  "sentenceMeaning",
  "Hangisinde gerçekleşmemiş bir beklenti dile getirilmiştir?",
  "Sunumun daha kısa süreceğini sanmıştım.",
  "Sunumun üç bölümünü not aldım.|Sunum sabah başladı.|Son slaytı birlikte inceledik.|Sunum bitince salondan çıktık.",
  "'Sanmıştım' bağlamda beklenenin gerçekleşmediğini anlatır.",
  "Orta"
 ],
 [
  "sentenceMeaning",
  "Hangisinde neden-sonuç ilişkisi vardır?",
  "Yol kapandığı için teslimat gecikti.",
  "Teslimatı hızlandırmak için erken çıktık.|Teslimat yarın da yapılabilir.|Paketleri kapının önüne koyduk.|Teslimatın yapılmasını bekliyoruz.",
  "Yolun kapanması gecikmenin nedenidir.",
  "Kolay"
 ],
 [
  "sentenceMeaning",
  "Hangisi kişisel beğeni içeren öznel bir yargıdır?",
  "Bu öykünün anlatımı son derece etkileyici.",
  "Öykü dokuz sayfadan oluşuyor.|Öykünün başlığı iki kelimedir.|Kitapta altı öykü vardır.|Öykü ilk bölümde yer alıyor.",
  "Etkileyicilik kişiye göre değişebilir.",
  "Kolay"
 ],
 [
  "sentenceMeaning",
  "Hangisinde bir işi yapma önerisi vardır?",
  "Dosyanın bir kopyasını ayrı bir yerde saklamalısın.",
  "Dosyanın bir kopyasını sakladım.|Dosya açılırken uyarı verdi.|Dosyanın adı değişti.|Dosya iki bölüm içeriyor.",
  "'-malısın' burada uygulanabilir bir öneri bildirir.",
  "Kolay"
 ],
 [
  "sentenceMeaning",
  "Hangisinde bir olayın gerçekleşme olasılığı bildirilmiştir?",
  "Otobüs yoğun trafik yüzünden gecikebilir.",
  "Otobüs saat dokuzda hareket etti.|Otobüs durağın önünde bekliyor.|Otobüsün kapıları kapandı.|Otobüsün güzergâhı değişti.",
  "'-ebilir' olasılık anlamı verir.",
  "Kolay"
 ],
 [
  "sentenceMeaning",
  "Hangisinde aşamalı bir değişim anlatılmaktadır?",
  "Yeni düzene alıştıkça işlerin tamamlanma süresi kısalıyor.",
  "Bugün üç iş tamamlandı.|İşlerin listesi masada duruyor.|Yeni düzen dün tanıtıldı.|Listeyi ikiye ayırdık.",
  "'Alıştıkça ... kısalıyor' zamanla gerçekleşen değişimi ifade eder.",
  "Orta"
 ],
 [
  "sentenceMeaning",
  "Hangisi bir varsayım cümlesidir?",
  "Diyelim ki yarın elektrik kesildi; planımızı nasıl uygularız?",
  "Yarın elektrik kesileceği açıklandı.|Elektrik kesintisi dün sona erdi.|Kesinti sırasında lambalar söndü.|Elektrik yeniden geldi.",
  "'Diyelim ki' gerçekliği ileri sürmeden bir durum kabul eder.",
  "Kolay"
 ]
];
const lessonRows060=[
 [
  "ratio",
  "Harita ölçeğini gerçek mesafeye çevirme",
  "Ölçek paydası, haritadaki bir birimin gerçekte kaç aynı birime karşılık geldiğini gösterir.",
  "Gerçek uzaklık = harita uzunluğu × ölçek paydası",
  "1:50000 ölçekli haritada 3,6 cm ölçülen yol gerçekte kaç metredir?",
  [
   "3,6×50000=180000 cm.",
   "100 cm=1 m olduğundan 180000/100=1800 m."
  ],
  "Santimetre sonucunu doğrudan metre diye yazma."
 ],
 [
  "percent",
  "Kâr oranının tabanı",
  "Kâr oranı maliyet üzerinden verilmişse satış fiyatını maliyetin artırılmış hâli olarak düşün.",
  "Satış = maliyet × (1+kâr oranı)",
  "%25 kârla 625 TL'ye satılan ürünün maliyeti kaç TL?",
  [
   "625=1,25×maliyet.",
   "625/1,25=500 TL."
  ],
  "Satış fiyatının yüzde 25'ini çıkarma."
 ],
 [
  "gcdlcm",
  "Ortak bakım ve ortak periyot",
  "Farklı tekrar sürelerinin yeniden aynı anda gerçekleştiği en kısa zaman EKOK'tur.",
  "EKOK: asal çarpanların en büyük üsleri",
  "12 ve 20 günde bir tekrar eden iki bakım bugün yapıldı. Tekrar ne zaman birlikte?",
  [
   "12=2²×3; 20=2²×5.",
   "EKOK=4×3×5=60 gün."
  ],
  "Periyotları toplamak ortak zamanı vermez."
 ],
 [
  "absolutevalue",
  "Merkezden iki yönde uzaklık",
  "Mutlak değer, işaretli uzaklığı değil uzaklığın büyüklüğünü ölçer.",
  "|x−a|=r → x=a±r",
  "|x−7|=11 denkleminin çözümleri nelerdir?",
  [
   "x−7=11 veya −11.",
   "x=18 veya −4; ikisi de 7'ye 11 uzaklıktadır."
  ],
  "Negatif çözümü atlama."
 ],
 [
  "geometryarea",
  "İç şerit sonrası alan",
  "Dikdörtgenin çevresine içeriden eş genişlikte şerit ayrılırsa her boyuttan iki şerit genişliği çıkar.",
  "İç alan=(a−2w)(b−2w)",
  "20×15 m alanda 1,5 m iç çevre şeridi ayrılırsa orta alan?",
  [
   "Boyutlar 17 ve 12 metredir.",
   "17×12=204 m²."
  ],
  "Bir boyuttan şerit genişliğini yalnız bir kez çıkarma."
 ],
 [
  "motion",
  "Molalı yolculuk",
  "Ortalama sürat, başlangıçtan bitişe geçen tüm süreye göre ölçülüyorsa bekleme süresi de paydaya katılır.",
  "Ortalama sürat = toplam yol / toplam geçen süre",
  "30 km yol 40 dakikada tamamlanıp 20 dakika bekleniyor. Ortalama sürat?",
  [
   "Toplam geçen süre 60 dakika=1 saat.",
   "30/1=30 km/sa."
  ],
  "Molada yol artmaz ama süre artar."
 ],
 [
  "sets",
  "Birleşimden kesişime",
  "İki gruptan en az birinde olanların sayısı iki grubun toplamından ortak üyelerin bir kez çıkarılmasıyla bulunur.",
  "|A∩B|=|A|+|B|−|A∪B|",
  "22 kişi A, 19 kişi B kursuna katılıyor; toplam 32 farklı kişi varsa ortak sayı?",
  [
   "22+19=41.",
   "41−32=9 ortak kişi."
  ],
  "Ortak üyeler iki grupta da sayılmıştır."
 ],
 [
  "work",
  "Zıt yönlü iş hızları",
  "Bir kaynak dolduruyor, diğeri boşaltıyorsa saatlik hızlar birbirinden çıkarılır.",
  "Net hız = 1/a−1/b",
  "Depoyu 6 saatte dolduran ve 18 saatte boşaltan iki vana açık. Dolma süresi?",
  [
   "Net hız 1/6−1/18=1/9 depo/saat.",
   "1/(1/9)=9 saat."
  ],
  "Boşaltma hızını toplama."
 ],
 [
  "mixture",
  "Buharlaşmada çözünen madde",
  "Yalnız çözücü buharlaştığında çözünen madde kütlesi değişmez; oran artar.",
  "Yeni kütle = çözünen kütlesi / hedef oran",
  "%10 tuzlu 500 g çözeltinin oranı %25 olunca kaç gram su kaybolur?",
  [
   "Tuz 50 g kalır.",
   "Yeni toplam 50/0,25=200 g; 300 g su kaybolur."
  ],
  "Tuzun da buharlaştığını varsayma."
 ],
 [
  "triangleSimilarity",
  "Kenar oranından alan oranına",
  "Benzer şekillerde çevre uzunluğu doğrusal, alan ikinci kuvvetle değişir.",
  "Alan oranı = kenar oranının karesi",
  "Kenar oranı 2:5 ve küçük alan 24 ise büyük alan?",
  [
   "Alan oranı 4:25.",
   "24×25/4=150."
  ],
  "Alanı 5/2 ile çarpma."
 ],
 [
  "combination051",
  "En az birini seçme",
  "En az bir koşulunda tüm geçerli seçimlerden hiçbirini içermeyen seçimleri çıkarmak çoğu zaman daha kolaydır.",
  "C(n,r)−C(n−k,r)",
  "9 kişiden 2 kişi seçilecek; 3 belirli kişiden en az biri bulunmalı. Kaç seçim?",
  [
   "Tümü C(9,2)=36.",
   "Hiçbiri C(6,2)=15; 36−15=21."
  ],
  "Birden fazla belirli kişinin birlikte seçilmesini iki kez sayma."
 ],
 [
  "statistics051",
  "Hatalı kaydı düzeltme",
  "Ortalama düzeltirken önce eski toplamı bul, hatalı ölçümü çıkar ve doğru ölçümü ekle.",
  "Yeni ortalama=(n×eski ortalama−hatalı+doğru)/n",
  "Beş ölçümün ortalaması 20; 28 yerine 13 yazılmalıydı. Yeni ortalama?",
  [
   "Eski toplam 100; yeni toplam 100−28+13=85.",
   "85/5=17."
  ],
  "Ortalamanın kendisinden 15 çıkarma."
 ],
 [
  "paragraph",
  "Metinden kesin çıkarım",
  "Kesin çıkarım, metnin açıkça söylediği veya zorunlu olarak gerektirdiği bilgidir; mümkün olan her yorum değildir.",
  "Metin kanıtı → zorunlu yargı",
  "Bir kütüphane ziyaretçilerin önerilerinden bazılarını uyguladı. Bütün önerileri uyguladığı söylenebilir mi?",
  [
   "Bazı önerilerin uygulandığı açık.",
   "Bütününün uygulandığı zorunlu değil; bu çıkarım yapılamaz."
  ],
  "Bazı ve bütün ifadelerini karıştırma."
 ],
 [
  "paragraphStructure",
  "Anlatım yolunu işlevinden tanıma",
  "Bir örnek soyut düşünceyi somutlaştırır; karşılaştırma iki veya daha fazla varlığın ortak veya farklı yönlerini gösterir.",
  "Örnek = somutlaştırma; karşılaştırma = ilişki",
  "'Eski yöntem daha hızlıydı, yeni yöntem daha az hata üretiyor.' Hangi yol?",
  [
   "İki yöntem ve farklı özellikleri belirlenir.",
   "Karşılaştırma vardır."
  ],
  "Her örnek cümleyi karşılaştırma kabul etme."
 ],
 [
  "sentenceMeaning",
  "Koşul ve neden arasındaki ayrım",
  "Koşul, bir yargının gerçekleşmesinin bağlı olduğu durumdur; neden gerçekleşen veya kabul edilen sonucun gerekçesidir.",
  "Olursa → koşul; olduğu için → neden",
  "'Dosya açılırsa kontrol edeceğim.' ile 'Dosya açılmadığı için kontrol edemedim.' arasındaki fark?",
  [
   "İlkinde kontrol henüz koşula bağlıdır.",
   "İkincide gerçekleşmeyen kontrolün gerekçesi verilmiştir."
  ],
  "Her iki cümlede de ilişki var diye aynı anlamı verme."
 ],
 [
  "probability051",
  "Birleşik olayda ortak sonuç",
  "Bir veya diğer koşulu sağlayan sonuçları sayarken her ikisini sağlayanları yalnız bir kez say.",
  "Uygun sonuç = A+B−ortak",
  "1–24 arasından 4'ün veya 6'nın katı kaç sayı vardır?",
  [
   "4'ün katı 6, 6'nın katı 4; ortak 12'nin katı 2.",
   "6+4−2=8."
  ],
  "Ortak katları iki kez sayma."
 ]
];
const newIds060=[];
function add060(rows,kind,subject){const ids=[];for(const [i,row] of rows.entries()){const [topic,prompt,correct,distractors,solution,difficulty,passage]=row,t=topicBy(topic);if(!t||t.subject!==subject)throw Error('060 topic '+topic);const id='v060'+kind+String(i+1).padStart(3,'0'),answer=(i*3+Math.floor(i/5)+1)%5,options=distractors.split('|');options.splice(answer,0,correct);if(new Set(options).size!==5)throw Error('060 choices '+id);const common={id,prompt,options,answer,solution,difficulty,difficultyBasis:'editorial-estimate',sourceRefs:officialTopicSources[topic].map(r=>r[0]),sourceStatus:subject==='Matematik'?'calculation-reviewed':passage?'passage-evidence':'original-semantic-reasoning',sourceEvidence:solution,...(passage?{passage}:{})};if(kind==='p')questionBank.push({...common,topic,hint:'Verilen koşulları ayır ve uygun kuralı seç.',feedback:options.map((_,j)=>j===answer?'':solution)});else examQuestions.push({...common,subject,topic:t.title,topicId:topic});ids.push(id);newIds060.push(id);}return ids;}
const mathExam060=add060(mathRows060.slice(0,30),'m','Matematik'),turkishExam060=add060(turkishRows060,'t','Türkçe');add060(mathRows060.slice(30),'p','Matematik');
exams.push({id:'math060',title:'Matematik branş denemesi · 30 soru',type:'Branş',minutes:35,ids:mathExam060},{id:'turkish060',title:'Türkçe branş denemesi · 30 soru',type:'Branş',minutes:35,ids:turkishExam060});
for(const [id,title,text,rule,example,steps,pitfall] of lessonRows060){const t=topicBy(id);if(!t)throw Error('060 lesson '+id);t.sections.push({title,text,rule,example,steps,pitfall});}
validateOfficialTopicSources();

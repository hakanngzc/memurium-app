// V0.4.5: second original full-length mock exam; official topic references, editorial questions.
const full045Rows=[
  [
    "paragraph",
    "Bir marangoz, hatalı parçaları hemen atmak yerine nerede yanlış yaptığını not ediyor. Bu tutumun temel yararı nedir?",
    "Deneyimden yararlanarak sonraki işi iyileştirmek",
    "Her hatanın maliyetini artırmak",
    "Üretimden vazgeçmek",
    "Yalnız hızlı çalışmak",
    "Başkasının yöntemini sorgusuz almak",
    "Hataları incelemesi sonraki çalışmasını geliştirmeye yöneliktir."
  ],
  [
    "paragraph",
    "Bir kütüphane yalnızca kitap saklayan bir yer değildir; farklı görüşlerin karşılaştığı bir ortamdır. Bu cümlede kütüphanenin hangi özelliği vurgulanır?",
    "Düşünsel etkileşime ortam hazırlaması",
    "Kitap fiyatlarını belirlemesi",
    "Sessizliği zorunlu kılması",
    "Yalnız ders kitabı bulundurması",
    "Binanın büyüklüğü",
    "Farklı görüşlerin karşılaşması düşünsel etkileşimi gösterir."
  ],
  [
    "paragraph",
    "Bir yolculukta varış noktasını bilmek önemlidir; fakat yolda değişen koşullara göre güzergâhı değiştirebilmek de gerekir. Bu düşüncenin çalışma hayatına uyarlanması hangisidir?",
    "Hedefi korurken yöntemleri gerektiğinde değiştirmek",
    "Her gün hedefi değiştirmek",
    "Plansız hareket etmek",
    "Sonucu önemsememek",
    "Yalnız başlangıç koşullarına bakmak",
    "Hedef ve uygulama yolu farklıdır; yöntem esnek olabilir."
  ],
  [
    "paragraph",
    "Elindeki tohumu saklayan kişi onu korur; toprağa eken kişi ise çoğalma olanağı yaratır. Bilgiye ilişkin benzer düşünce hangisidir?",
    "Bilgiyi kullanmak ve paylaşmak yeni olanaklar doğurabilir.",
    "Bilgiyi paylaşmak her zaman yok eder.",
    "Bilgi yalnız depolanmalıdır.",
    "Deneyim öğrenmeyi engeller.",
    "Yeni fikirler gereksizdir.",
    "Tohum örneği bilginin kullanılarak gelişebileceğini anlatır."
  ],
  [
    "paragraph",
    "Bir araştırmacı ölçüm sonucunu beğenmese bile kayda geçirir. Bu davranışta hangi özellik öne çıkar?",
    "Nesnellik",
    "Önyargı",
    "Kararsızlık",
    "Gösteriş",
    "Acelecilik",
    "Sonucu kişisel beklentilerine göre değiştirmemesi nesnelliktir."
  ],
  [
    "paragraph",
    "Yeni bir beceri öğrenirken küçük ilerlemeler çoğu zaman fark edilmez; düzenli kayıtlar bu ilerlemeyi görünür kılar. Önerilen uygulama nedir?",
    "Gelişimi belirli aralıklarla belgelemek",
    "Yalnız sonuca bakmak",
    "Her denemede yöntemi bırakmak",
    "Kayıtları silmek",
    "Sadece başkalarını izlemek",
    "Metin düzenli kayıt tutmayı önerir."
  ],
  [
    "paragraph",
    "Bir bahçenin güzelliği yalnızca aynı tür çiçeklerin çoğalmasına değil, farklı bitkilerin uyumuna da bağlıdır. Metin hangi düşünceyi destekler?",
    "Çeşitlilik uyum içinde değer yaratabilir.",
    "Bütün farklılıklar engellenmelidir.",
    "Tek tip bitki zorunludur.",
    "Uyum çeşitliliği yok eder.",
    "Bahçeler bakımsız bırakılmalıdır.",
    "Farklı bitkilerin uyumu çeşitliliğin yararını gösterir."
  ],
  [
    "paragraph",
    "Bir konuşmacı, dinleyicinin neyi bildiğini sormadan konuyu çok ayrıntılı anlatınca anlaşılmadığını fark etti. Sorunun temel nedeni nedir?",
    "Anlatımı dinleyiciye göre uyarlamaması",
    "Çok kısa konuşması",
    "Konuyu bilmemesi",
    "Dinleyicinin soru sorması",
    "Sesini alçaltması",
    "Dinleyicinin bilgi düzeyi dikkate alınmamıştır."
  ],
  [
    "paragraphStructure",
    "Bir metin önce bir sorun tanımlıyor, sonra çözüm yollarını açıklıyor, en sonda bunları karşılaştırıyor. Metnin düzeni hangisidir?",
    "Sorun, çözüm ve değerlendirme",
    "Yalnız zaman sırası",
    "Tanım ve karşıtlık olmadan liste",
    "Sonuçtan nedene tek cümle",
    "Rastgele örnekler",
    "Metindeki üç bölüm sorunu, çözümü ve değerlendirmeyi izler."
  ],
  [
    "paragraphStructure",
    "“Bu yüzden” sözüyle başlayan bir cümleden önce genellikle hangi tür bilgi beklenir?",
    "Sonuca yol açan neden",
    "Yeni bir konu başlığı",
    "Kişinin adı",
    "Bir tanımın eş anlamlısı",
    "Soru işareti",
    "Bu yüzden ifadesi önceki nedenle sonucu bağlar."
  ],
  [
    "sentenceMeaning",
    "“Yol uzundu ama manzara güzeldi.” cümlesinde baskın anlam ilişkisi nedir?",
    "Karşıtlık",
    "Koşul",
    "Amaç",
    "Neden",
    "Tanım",
    "Ama bağlacı karşıt iki durumu bağlar."
  ],
  [
    "sentenceMeaning",
    "“Haritayı kontrol edersek yanlış sokağa sapmayız.” cümlesinde hangi ilişki vardır?",
    "Koşul-sonuç",
    "Karşılaştırma",
    "Tanımlama",
    "Örnekleme",
    "Benzetme",
    "Sapmamak haritayı kontrol etme koşuluna bağlanır."
  ],
  [
    "sentenceMeaning",
    "“Dosyayı yeniden düzenlemek üzere masasına geçti.” cümlesinde hangi anlam vardır?",
    "Amaç",
    "Pişmanlık",
    "Karşılaştırma",
    "Kesinlik",
    "Varsayım",
    "Üzere ifadesi geçme eyleminin amacını belirtir."
  ],
  [
    "sentenceMeaning",
    "“Bu yıl geçen yıla göre daha az su harcadık.” hangi ilişkiyi içerir?",
    "Karşılaştırma",
    "Koşul",
    "Öneri",
    "Tanım",
    "Örnekleme",
    "İki farklı zamanın su tüketimi karşılaştırılır."
  ],
  [
    "spelling",
    "Aşağıdaki cümlelerin hangisinde bağlaç olan de doğru yazılmıştır?",
    "Elif de toplantıya katıldı.",
    "Elifde toplantıya katıldı.",
    "Elif'de toplantıya katıldı.",
    "Elif te toplantıya katıldı.",
    "Elif' de toplantıya katıldı.",
    "Bağlaç olan de ayrı yazılır ve kesme işareti almaz."
  ],
  [
    "spelling",
    "Soru eki hangi cümlede doğru yazılmıştır?",
    "Yarın gelecek misin?",
    "Yarın gelecekmisin?",
    "Yarın gelecek mi sin?",
    "Yarın gelecekmi sin?",
    "Yarın gelecek'misin?",
    "Soru eki ayrı, ardından gelen kişi eki bitişik yazılır."
  ],
  [
    "spelling",
    "Hangisinde bulunma durumu eki doğru yazılmıştır?",
    "Kitap masada duruyor.",
    "Kitap masa da duruyor.",
    "Kitap masa'da duruyor.",
    "Kitap masa ta duruyor.",
    "Kitap masa-da duruyor.",
    "Bulunma eki sözcüğe bitişik yazılır."
  ],
  [
    "punctuation",
    "“Çantaya üç şey koydu: defter, kalem ve silgi.” cümlesinde iki noktanın işlevi nedir?",
    "Açıklama veya sıralamayı başlatmak",
    "Soru bildirmek",
    "Sözcüğü kısaltmak",
    "Cümleleri birbirinden gizlemek",
    "Seslenmeyi belirtmek",
    "İki nokta kendisinden sonra gelecek açıklamayı ve listeyi bildirir."
  ],
  [
    "capitals",
    "Özel adın yazımı hangi cümlede doğrudur?",
    "Geçen yaz Van Gölü’nü gördük.",
    "Geçen yaz van gölü’nü gördük.",
    "Geçen yaz Van gölü’nü gördük.",
    "Geçen yaz van Gölü’nü gördük.",
    "Geçen yaz Van Gölü nü gördük.",
    "Coğrafi özel adın iki sözcüğü de büyük harfle başlar; çekim eki ayrılır."
  ],
  [
    "verbals",
    "“Koşarak sınıfa girdi.” cümlesindeki fiilimsi hangisidir?",
    "Koşarak",
    "Sınıfa",
    "Girdi",
    "Sınıf",
    "Yoktur",
    "Koşarak, zarf-fiil eki almıştır."
  ],
  [
    "verbals",
    "“Okunacak kitapları ayırdı.” cümlesindeki okunacak sözcüğünün görevi nedir?",
    "Sıfat-fiil",
    "Çekimli fiil",
    "İsim-fiil",
    "Bağlaç",
    "Edat",
    "Okunacak sözcüğü kitapları niteler."
  ],
  [
    "verbals",
    "“Yüzmek sağlıklıdır.” cümlesindeki yüzmek sözcüğü hangi fiilimsi türüdür?",
    "İsim-fiil",
    "Zarf-fiil",
    "Sıfat-fiil",
    "Çekimli fiil",
    "Edat",
    "−mek ekiyle eylem adı oluşturulmuştur."
  ],
  [
    "verbTense",
    "“Defteri yarın getireceğiz.” cümlesinin yüklemi hangi kiptedir?",
    "Gelecek zaman",
    "Görülen geçmiş zaman",
    "Şimdiki zaman",
    "Duyulan geçmiş zaman",
    "Geniş zaman",
    "−ecek gelecek zaman ekidir."
  ],
  [
    "verbTense",
    "“Her sabah yürürüm.” yükleminde hangi zaman kullanılmıştır?",
    "Geniş zaman",
    "Geçmiş zaman",
    "Gelecek zaman",
    "Şimdiki zaman",
    "Dilek kipi",
    "−ür geniş zaman, −üm birinci tekil kişi ekidir."
  ],
  [
    "wordTypes",
    "“Bu çanta oldukça ağır.” cümlesindeki ağır sözcüğü hangi görevde kullanılmıştır?",
    "Sıfat",
    "Bağlaç",
    "Edat",
    "Zarf",
    "Zamir",
    "Ağır sözcüğü çantanın niteliğini bildirir."
  ],
  [
    "wordTypes",
    "“Çocuklar hızla koştu.” cümlesinde hızla sözcüğünün türü nedir?",
    "Zarf",
    "Sıfat",
    "Zamir",
    "Bağlaç",
    "Ünlem",
    "Fiilin nasıl gerçekleştiğini belirtir."
  ],
  [
    "sentenceParts",
    "“Zeynep sabah mektubu yazdı.” cümlesinde belirtili nesne hangisidir?",
    "Mektubu",
    "Zeynep",
    "Sabah",
    "Yazdı",
    "Yoktur",
    "Neyi yazdı sorusunun cevabı mektubu sözcüğüdür."
  ],
  [
    "sentenceParts",
    "“Bahçedeki kuşlar öttü.” cümlesinin öznesi hangisidir?",
    "Bahçedeki kuşlar",
    "Bahçedeki",
    "Öttü",
    "Bahçe",
    "Yoktur",
    "Ötme eylemini yapan varlık bahçedeki kuşlardır."
  ],
  [
    "verbalLogic",
    "Üç sunum A, B ve C sırasıyla yapılacaktır. A, C'den önce; B, A'dan sonra ve C'den önce olduğuna göre sıra nedir?",
    "A–B–C",
    "A–C–B",
    "B–A–C",
    "C–A–B",
    "B–C–A",
    "A önce, B ortada, C sonda olmak zorundadır."
  ],
  [
    "verbalLogic",
    "Ece, Can ve Nil kırmızı, mavi ve yeşil kartlardan farklı birer kart seçmiştir. Ece kırmızı, Can yeşil seçmediğine göre Can hangi kartı almıştır?",
    "Mavi",
    "Kırmızı",
    "Yeşil",
    "Mavi veya yeşil",
    "Belirlenemez",
    "Kırmızı Ece'dedir, yeşil Can'da değildir; Can mavi alır."
  ],
  [
    "integers",
    "−8 + 3 × (−4) işleminin sonucu nedir?",
    "−20",
    "20",
    "−44",
    "4",
    "−5",
    "Çarpma önce yapılır: −8−12=−20."
  ],
  [
    "integers",
    "Bir asansör −3. kattan 9 kat yukarı çıkıp 4 kat aşağı iniyor. Son kat nedir?",
    "2",
    "−2",
    "10",
    "6",
    "−16",
    "−3+9−4=2."
  ],
  [
    "fractions",
    "Bir deponun 3/8'i doludur. Deponun tamamının 1/4'ü kadar su eklenirse doluluk kaç olur?",
    "5/8",
    "1/2",
    "7/8",
    "3/12",
    "3/4",
    "1/4=2/8; toplam 5/8."
  ],
  [
    "fractions",
    "2,4 ÷ 0,6 işleminin sonucu kaçtır?",
    "4",
    "0,4",
    "14,4",
    "1,8",
    "40",
    "24/6=4."
  ],
  [
    "ratio",
    "Bir haritada 4 cm, 12 km'yi gösteriyor. 7 cm kaç km'yi gösterir?",
    "21",
    "18",
    "24",
    "28",
    "16",
    "1 cm 3 km, 7 cm 21 km."
  ],
  [
    "ratio",
    "Bir karışımda un ve şeker kütleleri 5:2 oranındadır. Toplam 560 g ise şeker kaç gramdır?",
    "160",
    "120",
    "240",
    "400",
    "280",
    "7 birim 560 g, 2 birim 160 g."
  ],
  [
    "percent",
    "Bir ürün 800 TL'den %15 indirimle satılırsa fiyatı kaç TL olur?",
    "680",
    "720",
    "650",
    "785",
    "920",
    "800×0,85=680."
  ],
  [
    "percent",
    "Bir sayı %20 artırıldığında 96 oluyor. İlk sayı kaçtır?",
    "80",
    "76",
    "72",
    "84",
    "115,2",
    "1,2x=96; x=80."
  ],
  [
    "equations",
    "5(x−2)=3x+8 denkleminin çözümü kaçtır?",
    "9",
    "4",
    "6",
    "−9",
    "7",
    "5x−10=3x+8, 2x=18."
  ],
  [
    "equations",
    "Bir sayının üç katının 7 eksiği 29'dur. Sayı kaçtır?",
    "12",
    "10",
    "11",
    "9",
    "36",
    "3x−7=29; x=12."
  ],
  [
    "inequalities",
    "7−4x ≥ 19 eşitsizliğini sağlayan en büyük tam sayı kaçtır?",
    "−3",
    "3",
    "−4",
    "−2",
    "0",
    "−4x≥12, x≤−3."
  ],
  [
    "inequalities",
    "2x+1 < 11 ve x ≥ 2 koşullarını sağlayan kaç tam sayı vardır?",
    "3",
    "2",
    "4",
    "5",
    "6",
    "2≤x<5; 2,3,4."
  ],
  [
    "exponents",
    "3² × 3³ ÷ 3⁴ işleminin sonucu nedir?",
    "3",
    "9",
    "27",
    "1",
    "81",
    "Üsler 2+3−4=1."
  ],
  [
    "exponents",
    "(−2)⁴ − 2³ kaçtır?",
    "8",
    "−8",
    "24",
    "−24",
    "0",
    "16−8=8."
  ],
  [
    "divisibility",
    "42a üç basamaklı sayısı 9'a tam bölünüyorsa a kaçtır?",
    "3",
    "0",
    "6",
    "9",
    "2",
    "4+2+a=9 için a=3."
  ],
  [
    "divisibility",
    "Aşağıdaki sayılardan hangisi asal sayıdır?",
    "47",
    "49",
    "51",
    "57",
    "63",
    "47'nin 2,3,5'e bölümü tam değildir; karekökü 7'den küçüktür."
  ],
  [
    "gcdlcm",
    "18 ve 24'ün en küçük ortak katı kaçtır?",
    "72",
    "36",
    "48",
    "96",
    "6",
    "18=2×3², 24=2³×3; EKOK=72."
  ],
  [
    "gcdlcm",
    "48 ve 60 cm'lik ipler eşit ve mümkün olan en uzun parçalara ayrılacak. Bir parçanın uzunluğu kaç cm'dir?",
    "12",
    "6",
    "8",
    "10",
    "24",
    "EBOB(48,60)=12."
  ],
  [
    "absolutevalue",
    "x−2 ifadesinin mutlak değeri 5 olduğuna göre x'in alabileceği değerlerin toplamı kaçtır?",
    "4",
    "0",
    "5",
    "−4",
    "10",
    "x=7 veya −3; toplam 4."
  ],
  [
    "geometryarea",
    "Kenarları 9 cm ve 14 cm olan dikdörtgenin çevresi kaç cm'dir?",
    "46",
    "126",
    "23",
    "36",
    "42",
    "2×(9+14)=46."
  ],
  [
    "geometryarea",
    "Tabanı 15 cm ve bu tabana ait yüksekliği 8 cm olan üçgenin alanı kaç cm²'dir?",
    "60",
    "120",
    "46",
    "23",
    "80",
    "15×8/2=60."
  ],
  [
    "circle",
    "Çapı 14 cm olan çemberin çevresi kaç cm'dir? (π=22/7)",
    "44",
    "22",
    "154",
    "28",
    "88",
    "Çevre π×çap=44."
  ],
  [
    "radicals",
    "√75 − √12 ifadesinin sade biçimi nedir?",
    "3√3",
    "7√3",
    "√63",
    "5√3",
    "2√3",
    "5√3−2√3=3√3."
  ],
  [
    "motion",
    "Bir araç 150 km'yi sabit 75 km/sa hızla kaç saatte gider?",
    "2",
    "1,5",
    "2,5",
    "3",
    "0,5",
    "Süre=150/75=2."
  ],
  [
    "motion",
    "Aralarında 180 km bulunan iki araç birbirine doğru 40 ve 50 km/sa hızla ilerliyor. Kaç saatte karşılaşırlar?",
    "2",
    "3",
    "4",
    "1,5",
    "2,5",
    "Yaklaşma hızı 90 km/sa; 180/90=2."
  ],
  [
    "age",
    "Bir anne 36, çocuğu 12 yaşındadır. Kaç yıl sonra annenin yaşı çocuğunun iki katı olur?",
    "12",
    "6",
    "8",
    "18",
    "24",
    "36+t=2(12+t), t=12."
  ],
  [
    "work",
    "Bir işçi bir işi 6, diğeri 3 saatte bitiriyor. Birlikte kaç saatte bitirirler?",
    "2",
    "3",
    "4",
    "4,5",
    "1,5",
    "Saatlik iş 1/6+1/3=1/2."
  ],
  [
    "mixture",
    "200 g %10 tuzlu çözeltiye 100 g su ekleniyor. Yeni tuz oranı yaklaşık yüzde kaçtır?",
    "6,67",
    "5",
    "10",
    "15",
    "20",
    "20 g tuz /300 g çözelti ×100=6,67."
  ],
  [
    "sets",
    "A kümesinde 14, B kümesinde 11, kesişimlerinde 5 eleman varsa birleşim kaç elemanlıdır?",
    "20",
    "25",
    "30",
    "9",
    "6",
    "14+11−5=20."
  ],
  [
    "officialCharts",
    "Bir işletme pazartesi 18, salı 26, çarşamba 22 ürün sattı. Günlük ortalama kaçtır?",
    "22",
    "20",
    "24",
    "66",
    "26",
    "66/3=22."
  ],
  [
    "earlyTurks",
    "Orhun Yazıtları tarih araştırmalarında öncelikle hangi tür kaynaktır?",
    "Yazılı birincil kaynak",
    "Modern ders kitabı",
    "Sözlü rivayet derlemesi",
    "Arkeoloji haritası",
    "Sonradan yazılmış roman",
    "Yazıtlar döneme ait yazılı belgelerdir."
  ],
  [
    "earlyTurks",
    "Göktürklerin tarihî yazıtlarında kullanılan dil hangisidir?",
    "Eski Türkçe",
    "Latince",
    "Arapça",
    "Yunanca",
    "İtalyanca",
    "Orhun Yazıtları Eski Türkçe metinlerdir."
  ],
  [
    "karahan",
    "Yusuf Has Hacib'in siyaset ve yönetim anlayışını işlediği eseri hangisidir?",
    "Kutadgu Bilig",
    "Seyahatname",
    "Nutuk",
    "Cihannüma",
    "Risaletü'n Nushiyye",
    "Kutadgu Bilig devlet yönetimi ve ideal insan üzerine öğütler içerir."
  ],
  [
    "gazne",
    "Dandanakan Savaşı'nda Gaznelilerin karşısında hangi güç bulunuyordu?",
    "Selçuklular",
    "Bizans",
    "Memlükler",
    "Osmanlılar",
    "Safeviler",
    "1040 Dandanakan Savaşı Selçuklular ile Gazneliler arasındadır."
  ],
  [
    "anatSeljuk",
    "Kösedağ Savaşı Türkiye Selçukluları ile hangi güç arasında gerçekleşmiştir?",
    "Moğollar",
    "Bizans",
    "Ruslar",
    "Memlükler",
    "Venedikliler",
    "1243 Kösedağ Savaşı Moğollara karşıdır."
  ],
  [
    "ottomanOrhan",
    "İznik'te ilk Osmanlı medresesinin açılması hangi alandaki gelişmedir?",
    "Eğitim",
    "Deniz ticareti",
    "Maliye",
    "Tarım",
    "Diplomasi",
    "Medrese bir eğitim kurumudur."
  ],
  [
    "ottomanOrhan",
    "Bursa'nın fethi sonrasında şehrin Osmanlı yönetimindeki önemini hangi özellik açıklar?",
    "Başkent hâline gelmesi",
    "Osmanlı'nın son başkenti olması",
    "Saltanatın burada kaldırılması",
    "Lozan görüşmelerine ev sahipliği yapması",
    "Cumhuriyetin burada ilan edilmesi",
    "Bursa kuruluş döneminde yönetim merkezi olmuştur."
  ],
  [
    "ottomanTimar",
    "Tımar sahibinin devletten aldığı tahsis temelde neyi ifade eder?",
    "Belirli vergi gelirlerinden yararlanma hakkını",
    "Toprağın sınırsız özel mülkiyetini",
    "Padişahlığa veraset hakkını",
    "Kadıları atama yetkisini",
    "Yabancı devletlerle antlaşma yetkisini",
    "Miri arazi mülkiyeti devlette kalır; hizmet karşılığı gelir tahsis edilir."
  ],
  [
    "ottomanTimar",
    "Tımarlı sipahilerin varlığı Osmanlı ordusunun hangi unsurunu güçlendirmiştir?",
    "Eyalet atlı birliklerini",
    "Denizaltı filolarını",
    "Kapıkulu piyadesinin tamamını",
    "Yabancı paralı donanmayı",
    "Medrese öğrencilerini",
    "Tımarlı sipahiler eyalet süvari kuvvetlerindendir."
  ],
  [
    "conquest",
    "İstanbul'un fethiyle siyasi varlığı sona eren devlet hangisidir?",
    "Bizans İmparatorluğu",
    "Memlük Devleti",
    "Gazne Devleti",
    "Safevi Devleti",
    "Avusturya Arşidüklüğü",
    "1453'te Bizans'ın başkenti fethedildi."
  ],
  [
    "conquest",
    "Anadolu ve Rumeli arasında denetimin güçlenmesi hangi olayın sonuçlarındandır?",
    "İstanbul'un fethi",
    "Dandanakan Savaşı",
    "Kösedağ Savaşı",
    "Lozan Antlaşması",
    "Amasya Genelgesi",
    "İstanbul'un alınması iki yakadaki Osmanlı topraklarının bütünlüğünü güçlendirdi."
  ],
  [
    "yavuz",
    "1514 Çaldıran Savaşı'nın karşı tarafı hangisidir?",
    "Safeviler",
    "Bizans",
    "Venedik",
    "Gazneliler",
    "Avusturya",
    "Yavuz Sultan Selim Safevilerle Çaldıran'da savaştı."
  ],
  [
    "yavuz",
    "Mercidabık ve Ridaniye zaferlerinin ardından Osmanlı hâkimiyetine giren önemli bölge hangisidir?",
    "Mısır",
    "İskandinavya",
    "Hindistan",
    "Japonya",
    "İspanya",
    "Memlük Devleti'nin yenilmesiyle Mısır Osmanlı yönetimine girdi."
  ],
  [
    "kanuni",
    "Belgrad'ın fethi ile Mohaç Savaşı hangi hükümdar döneminde gerçekleşmiştir?",
    "Kanuni Sultan Süleyman",
    "II. Murad",
    "Orhan Gazi",
    "Yavuz Sultan Selim",
    "III. Selim",
    "1521 Belgrad ve 1526 Mohaç Kanuni dönemindedir."
  ],
  [
    "kanuni",
    "Rodos'un fethi hangi alanda Osmanlı'nın konumunu güçlendirmiştir?",
    "Doğu Akdeniz deniz hâkimiyeti",
    "Orta Asya kara ticareti",
    "Baltık limanları",
    "Kuzey Amerika kolonileri",
    "Hint iç bölgeleri",
    "Rodos Doğu Akdeniz'de stratejik bir adadır."
  ],
  [
    "congresses",
    "Millî Mücadele'de Anadolu ve Rumeli Müdafaa-i Hukuk cemiyetlerinin birleştiği kongre hangisidir?",
    "Sivas Kongresi",
    "Erzurum Kongresi",
    "Balıkesir Kongresi",
    "Alaşehir Kongresi",
    "Pozantı Kongresi",
    "Sivas'ta millî cemiyetler ortak yapı altında toplandı."
  ],
  [
    "congresses",
    "Amasya Genelgesi'nde milletin bağımsızlığını yine milletin azim ve kararının kurtaracağı belirtilmiştir. Hangi düşünce öne çıkar?",
    "Millî irade",
    "Saltanatın kalıtsallığı",
    "Sömürgecilik",
    "Yabancı manda zorunluluğu",
    "Askerî yönetimin kalıcılığı",
    "Çözümün milletin kararına bağlanması millî iradeyi vurgular."
  ],
  [
    "assembly1920",
    "1921 Anayasası'nda egemenliğin kayıtsız şartsız millete ait olması hangi ilkeyi ifade eder?",
    "Millî egemenlik",
    "Mutlak monarşi",
    "Teokrasi",
    "Sömürge yönetimi",
    "Aristokrasi",
    "Egemenliğin kaynağı millet olarak belirtilir."
  ],
  [
    "fronts",
    "Birinci İnönü Savaşı Millî Mücadele'nin hangi cephesindedir?",
    "Batı Cephesi",
    "Doğu Cephesi",
    "Güney Cephesi",
    "Kanal Cephesi",
    "Galiçya Cephesi",
    "Yunan kuvvetlerine karşı Batı Cephesi'nde savaşılmıştır."
  ],
  [
    "fronts",
    "Sakarya Meydan Muharebesi'nin kronolojik olarak ardından gelen büyük askerî harekât hangisidir?",
    "Büyük Taarruz",
    "Çanakkale Savaşı",
    "Trablusgarp Savaşı",
    "Balkan Savaşı",
    "Dandanakan Savaşı",
    "Sakarya 1921, Büyük Taarruz 1922'dir."
  ],
  [
    "peace1923",
    "Mudanya Ateşkes Antlaşması'nın ardından kalıcı barış görüşmeleri hangi kentte yürütülmüştür?",
    "Lozan",
    "Berlin",
    "Viyana",
    "Roma",
    "Madrid",
    "Ateşkesi Lozan barış görüşmeleri izlemiştir."
  ],
  [
    "peace1923",
    "Lozan Barış Antlaşması hangi antlaşmanın uygulanmasını tarihsel olarak geçersiz bırakmıştır?",
    "Sevr",
    "Brest-Litovsk",
    "Versay",
    "Uşi",
    "Karlofça",
    "Lozan, Sevr'in yerine Türkiye'nin barış düzenini kurmuştur."
  ],
  [
    "reforms",
    "Tevhid-i Tedrisat Kanunu'nun temel hedefi nedir?",
    "Öğretim birliğini sağlamak",
    "Çoklu gümrük sistemi kurmak",
    "Saltanatı geri getirmek",
    "Yeni bir ordu cephesi açmak",
    "Tarım vergisini artırmak",
    "1924 kanunu öğretim kurumlarını ortak düzen altında toplamayı amaçladı."
  ],
  [
    "reforms",
    "Saltanatın kaldırılması hangi alanda temel bir değişikliktir?",
    "Siyasal yönetim",
    "Ulaşım",
    "Tarım",
    "Madencilik",
    "Spor",
    "Hanedana dayalı siyasal yetki kaldırılmıştır."
  ],
  [
    "principles",
    "Devletin ekonomik kalkınmada yönlendirici rol üstlenmesi Atatürk'ün hangi ilkesiyle ilgilidir?",
    "Devletçilik",
    "Milliyetçilik",
    "Laiklik",
    "Cumhuriyetçilik",
    "İnkılapçılık",
    "Devletçilik ekonomik alanda devletin rolünü ifade eder."
  ],
  [
    "principles",
    "Kanun önünde ayrıcalıksızlık ve toplumsal eşitlik hangi ilkeyle doğrudan ilişkilidir?",
    "Halkçılık",
    "Devletçilik",
    "İnkılapçılık",
    "Milliyetçilik",
    "Cumhuriyetçilik",
    "Halkçılık sınıf ve zümre ayrıcalığını reddeden eşitliği vurgular."
  ],
  [
    "postwarTurkey",
    "Türkiye 1952'de hangi kolektif savunma örgütüne üye olmuştur?",
    "NATO",
    "Avrupa Birliği",
    "Varşova Paktı",
    "OPEC",
    "ASEAN",
    "Türkiye'nin NATO üyeliği 1952'dir."
  ],
  [
    "mountains",
    "Karadeniz kıyısında dağların kıyıya paralel uzanması kıyı ile iç kesim arasında hangi farkı artırabilir?",
    "İklim farkını",
    "Güneş'in doğuş yönünü",
    "Dünya'nın dönme hızını",
    "Enlem farkını",
    "Yılın gün sayısını",
    "Dağlar deniz etkisinin iç kesimlere ulaşmasını sınırlandırabilir."
  ],
  [
    "mountains",
    "Türkiye'de kıyıya dik uzanan dağların bulunduğu başlıca kıyı bölgesi hangisidir?",
    "Ege",
    "Doğu Karadeniz",
    "Batı Karadeniz",
    "Akdeniz'in doğusu",
    "Karadeniz'in tamamı",
    "Ege'de dağların kıyıya dik uzanması vadilerle iç kesimlere geçişi kolaylaştırır."
  ],
  [
    "soils",
    "Akarsuların taşıdığı malzemelerin biriktiği ovalarda hangi toprak türü yaygındır?",
    "Alüvyal toprak",
    "Podzol",
    "Tundra toprağı",
    "Laterit",
    "Çöl toprağı",
    "Alüvyal toprak akarsu biriktirmesiyle oluşur."
  ],
  [
    "soils",
    "Akdeniz iklimindeki kireçli arazilerde görülen kırmızı renkli toprak hangisidir?",
    "Terra rossa",
    "Çernezyom",
    "Podzol",
    "Tundra",
    "Alüvyon",
    "Terra rossa Akdeniz koşullarında gelişebilen kırmızı topraktır."
  ],
  [
    "vegetation",
    "Maki bitki örtüsünün yaz kuraklığına dayanıklı olması hangi iklimle uyumludur?",
    "Akdeniz",
    "Tundra",
    "Kutup",
    "Ekvatoral",
    "Muson",
    "Akdeniz ikliminin yazları sıcak ve kuraktır."
  ],
  [
    "vegetation",
    "İç Anadolu'nun doğal bitki örtüsünde yaygın ot topluluğu hangisidir?",
    "Bozkır",
    "Tropikal yağmur ormanı",
    "Maki",
    "Tundra",
    "Mangrov",
    "Yarı kurak karasal şartlar bozkır oluşumunu destekler."
  ],
  [
    "landforms",
    "Yeşilırmak'ın denize döküldüğü yerde oluşturduğu delta ovası hangisidir?",
    "Çarşamba",
    "Bafra",
    "Çukurova",
    "Gediz",
    "Silifke",
    "Çarşamba Ovası Yeşilırmak'ın biriktirmesiyle oluşur."
  ],
  [
    "riverBasins",
    "Suların denize ulaşmadan havza içinde göllerde veya yer altına sızarak sonlanabildiği havza türü nedir?",
    "Kapalı havza",
    "Açık havza",
    "Okyanus havzası",
    "Kıyı akıntısı",
    "Gelgit havzası",
    "Kapalı havzaların denize yüzey akışı yoktur."
  ],
  [
    "climateTurkey",
    "Yazın kurak, kışın yağışlı koşullar Türkiye'nin hangi kıyı ikliminin ayırt edici özelliğidir?",
    "Akdeniz",
    "Karadeniz",
    "Sert karasal",
    "Tundra",
    "Ekvatoral",
    "Akdeniz ikliminde yaz kuraklığı belirgindir."
  ],
  [
    "populationMigration",
    "İnsanların eğitim amacıyla bir ilden başka bir ile taşınması hangi hareketlilik türüdür?",
    "İç göç",
    "Dış göç",
    "Turizm",
    "Transit ticaret",
    "Günlük ulaşım",
    "Ülke sınırları içinde yerleşim değişikliği iç göçtür."
  ],
  [
    "populationMigration",
    "Bir sanayi kentinde iş olanaklarının çoğalması göç bakımından nasıl bir etkendir?",
    "Çekici",
    "İtici",
    "Nötr",
    "Jeolojik",
    "Astronomik",
    "İş olanakları yeni yerleşim yerine göçü teşvik edebilir."
  ],
  [
    "agri",
    "Yaz yağışı yetersiz tarım alanında su ihtiyacının yapay olarak karşılanması hangi uygulamadır?",
    "Sulama",
    "Nadas",
    "Erozyon",
    "Aşılama",
    "Hasat",
    "Sulama yağış açığını karşılamak amacıyla yapılır."
  ],
  [
    "stock",
    "Meraların verimli kullanılması hangi ekonomik faaliyete doğrudan katkı sağlar?",
    "Hayvancılık",
    "Gemi inşası",
    "Yazılım üretimi",
    "Bankacılık",
    "Madencilik",
    "Mera, otlayan hayvanlar için yem kaynağıdır."
  ],
  [
    "mining",
    "Emet ve Kırka işletmeleri hangi maden ürünleriyle tanınır?",
    "Bor",
    "Bakır",
    "Petrol",
    "Taş kömürü",
    "Krom",
    "Eti Maden'in Emet ve Kırka işletmeleri bor üretimiyle ilişkilidir."
  ],
  [
    "industry",
    "Fabrikada hammaddenin işlenip mamule dönüştürülmesi hangi ekonomik sektördür?",
    "İkincil",
    "Birincil",
    "Üçüncül",
    "Yalnız kamu sektörü",
    "Kayıt dışı sektör",
    "İmalat ikincil ekonomik faaliyettir."
  ],
  [
    "economicSectors",
    "Bir firmanın şehirler arasında yük taşıma hizmeti vermesi hangi sektördedir?",
    "Üçüncül",
    "Birincil",
    "İkincil",
    "Maden çıkarma",
    "Tarımsal üretim",
    "Taşımacılık bir hizmet faaliyetidir."
  ],
  [
    "energy",
    "Rüzgâr türbini elektrik üretirken hangi doğal enerji kaynağından yararlanır?",
    "Hareket eden hava",
    "Kömür yanması",
    "Uranyum parçalanması",
    "Ham petrol",
    "Doğal gaz yanması",
    "Rüzgârın kinetik enerjisi elektrik enerjisine dönüştürülür."
  ],
  [
    "industry",
    "Üretim tesisinin pazara yakın olması en doğrudan hangi maliyeti azaltabilir?",
    "Taşıma maliyetini",
    "Dünya'nın çekim kuvvetini",
    "Ülke nüfusunu",
    "Yıllık yağış miktarını",
    "Gün uzunluğunu",
    "Mesafe kısaldığında ürünlerin taşınma gideri azalabilir."
  ],
  [
    "powers",
    "Türkiye Cumhuriyeti Anayasası'nın 7. maddesine göre yasama yetkisi kime aittir?",
    "Türkiye Büyük Millet Meclisine",
    "Cumhurbaşkanlığı Kabinesine",
    "Anayasa Mahkemesine",
    "Danıştaya",
    "Valiliklere",
    "Anayasa m.7 yasama yetkisini TBMM'ye verir."
  ],
  [
    "powers",
    "Anayasa'nın 9. maddesine göre yargı yetkisi kimler tarafından kullanılır?",
    "Bağımsız ve tarafsız mahkemeler",
    "Siyasi partiler",
    "Belediyeler",
    "Bakanlıklar",
    "Meslek odaları",
    "Yargı yetkisi bağımsız ve tarafsız mahkemelerce kullanılır."
  ],
  [
    "basicRights",
    "Anayasa'nın 20. maddesi öncelikle hangi hakla ilgilidir?",
    "Özel hayatın gizliliği",
    "Vergi ödevi",
    "Seçimlerin yenilenmesi",
    "Savaş ilanı",
    "Bütçe kabulü",
    "20. madde özel hayatın gizliliğini düzenler."
  ],
  [
    "basicRights",
    "Anayasa'nın 42. maddesinde düzenlenen temel hak hangisidir?",
    "Eğitim ve öğrenim hakkı",
    "Dernek kurma hakkı",
    "Mülkiyet hakkı",
    "Dilekçe hakkı",
    "Yerleşme özgürlüğü",
    "42. madde eğitim ve öğrenim hakkı ve ödevine ilişkindir."
  ],
  [
    "parliament",
    "Anayasa'nın 75. maddesine göre TBMM kaç milletvekilinden oluşur?",
    "600",
    "450",
    "550",
    "500",
    "650",
    "75. madde 600 milletvekili öngörür."
  ],
  [
    "parliament",
    "Anayasa'nın 77. maddesine göre TBMM ve Cumhurbaşkanlığı seçimleri olağan durumda kaç yılda bir yapılır?",
    "5",
    "3",
    "4",
    "6",
    "7",
    "Anayasa m.77 beş yıllık seçim dönemini düzenler."
  ],
  [
    "president",
    "Anayasa'nın 101. maddesine göre Cumhurbaşkanı seçilebilmek için asgari yaş kaçtır?",
    "40",
    "25",
    "30",
    "35",
    "45",
    "101. madde kırk yaşını doldurmuş olmayı şart koşar."
  ],
  [
    "administrationBasics",
    "İdarenin kuruluş ve görevleriyle bir bütün olması Anayasa'nın hangi maddesinde yer alır?",
    "123",
    "2",
    "7",
    "42",
    "75",
    "123. madde idarenin bütünlüğünü düzenler."
  ],
  [
    "lawIntro",
    "Anayasa'nın 11. maddesine göre kanunlar hangi normla çelişemez?",
    "Anayasayla",
    "Herhangi bir sözlü talimatla",
    "Bir gazete yazısıyla",
    "Özel şirket yönetmeliğiyle",
    "Bir kişinin görüşüyle",
    "Anayasa üstün ve bağlayıcı temel normdur."
  ],
  [
    "worldHeritage",
    "Bir dünya mirası alanında ziyaretçi baskısının yönetilmesi öncelikle neyi amaçlar?",
    "Alanı gelecek kuşaklara koruyarak aktarmayı",
    "Tüm tarihî yapıları yenileriyle değiştirmeyi",
    "Alanı yalnız ticari reklama dönüştürmeyi",
    "Kültürel değerini silmeyi",
    "Ziyaretçi güvenliğini yok saymayı",
    "Miras yönetiminde korunma ve sürdürülebilirlik esastır."
  ],
  [
    "worldHeritage",
    "Dünya Mirası Geçici Listesi'ndeki bir alan hakkında hangi yargı doğrudur?",
    "Adaylık süreci ile kesin kayıt aynı şey değildir.",
    "Kesin listeye mutlaka alınmıştır.",
    "Tüm koruma statülerini kaybetmiştir.",
    "Yalnız doğal alan olmak zorundadır.",
    "Listeye giriş korumayı yasaklar.",
    "Geçici liste adaylık envanteridir; kesin kayıt ayrı süreçtir."
  ],
  [
    "worldHeritage",
    "Göbeklitepe hangi il sınırları içindedir?",
    "Şanlıurfa",
    "Konya",
    "Sivas",
    "İzmir",
    "Trabzon",
    "Göbeklitepe Şanlıurfa'da yer alır."
  ],
  [
    "powerStats",
    "Bir santral 5 MW sabit güçle 3 saat çalışırsa kaç MWh enerji üretir?",
    "15",
    "8",
    "2",
    "5",
    "1,67",
    "Enerji=güç×zaman=15 MWh."
  ],
  [
    "powerStats",
    "Bir tesisin 24 MWh enerji üretmesi için 6 MW sabit güçle kaç saat çalışması gerekir?",
    "4",
    "6",
    "12",
    "18",
    "30",
    "Süre=24/6=4 saat."
  ],
  [
    "powerStats",
    "Aynı süre çalışan 8 MW ve 4 MW gücündeki iki santral için ideal koşullarda enerji üretim oranı nedir?",
    "2:1",
    "1:2",
    "1:1",
    "3:1",
    "4:1",
    "Eşit zamanda enerji güçle orantılıdır."
  ]
];
const full045Questions=full045Rows.map((r,i)=>{const [topicId,prompt,correct,...rest]=r,solution=rest.pop(),t=educationContent.topics.find(t=>t.id===topicId);if(!t)throw Error('Missing topic '+topicId);const answer=(i*3+2)%5,options=[...rest];options.splice(answer,0,correct);const direct=t.subject==='Matematik'||(t.subject==='Türkçe'&&!['spelling','punctuation','capitals','verbals','verbTense','wordTypes'].includes(topicId))||(topicId==='powerStats');return {id:'full045'+String(i+1).padStart(3,'0'),subject:t.subject,topic:t.title,topicId,prompt,options,answer,solution,sourceRefs:officialTopicSources[topicId].map(x=>x[0]),sourceStatus:direct?(t.subject==='Türkçe'?'passage-evidence':'calculation-reviewed'):'topic-reference'};});
const full045Exam={...full043Exam,id:'full045',title:'KPSS GY–GK tam deneme 02',ids:full045Questions.map(q=>q.id)};
examQuestions.push(...full045Questions);exams.push(full045Exam);

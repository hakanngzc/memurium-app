// V0.3.9 – official source-backed original exercises.
const refs039={
  "agri": [
    [
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/cografya/11/unite2/bolum2/files/basic-html/page34.html",
      "MEB · Coğrafya 11 · Buğday"
    ],
    [
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/cografya/11/unite2/bolum2/files/basic-html/page41.html",
      "MEB · Çay ve zeytin"
    ],
    [
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/beceri_temelli/11/cografya/files/basic-html/page67.html",
      "MEB · Tarımı etkileyen faktörler"
    ]
  ],
  "stock": [
    [
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/cografya/11/unite2/bolum2/files/basic-html/page49.html",
      "MEB · Coğrafya 11 · Büyükbaş"
    ],
    [
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/elazig-telafi/cografya/files/basic-html/page47.html",
      "MEB · Bitki örtüsü ve hayvancılık"
    ]
  ],
  "energy": [
    [
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/cografya/11/unite4/files/basic-html/page11.html",
      "MEB · Enerji kaynakları"
    ],
    [
      "https://www.enerji.gov.tr/bilgi-merkezi-enerji-ruzgar",
      "ETKB · Rüzgâr"
    ],
    [
      "https://enerji.gov.tr/bilgi-merkezi-enerji-jeotermal",
      "ETKB · Jeotermal"
    ]
  ],
  "seljuk": [
    [
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/defterim/9/tarih/files/basic-html/page196.html",
      "MEB · Büyük Selçuklu"
    ],
    [
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/tarih/9/unite6/files/basic-html/page27.html",
      "MEB · Nizamiye medreseleri"
    ],
    [
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/calisma_defteri/f8/9/tarih/files/basic-html/page15.html",
      "MEB · Nizamülmülk"
    ]
  ],
  "conquest": [
    [
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/kazanim_kavrama/10/tar/files/basic-html/page10.html",
      "MEB · İstanbul’un fethi"
    ],
    [
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/defterim/10/tarih/files/basic-html/page212.html",
      "MEB · Fatih dönemi"
    ]
  ],
  "powerStats": [
    [
      "https://www.enerji.gov.tr/bilgi-merkezi-enerji-elektrik?v=1.0.23",
      "ETKB · Elektrik · 21 Kasım 2026 güncellemesi"
    ]
  ]
};
const topics039=[
  {
    "id": "agri",
    "subject": "Coğrafya",
    "unit": "Türkiye ekonomisi",
    "title": "Türkiye’de tarım",
    "summary": "İklim, ürün ve verim.",
    "source": "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/cografya/11/unite2/bolum2/files/basic-html/page34.html",
    "sourceName": "MEB · Coğrafya 11 · Buğday",
    "sections": [
      {
        "title": "Tahıllar",
        "text": "Buğdayın gelişme döneminde yağış, olgunlaşma döneminde kuru hava elverişlidir. İç kesimlerdeki karasal iklim bu koşulları sağlayabilir. Üretim yıldan yıla değişir.",
        "rule": "Buğday: ilkbahar yağışı, yaz kuraklığı",
        "example": "İç Anadolu’da buğday neden yaygındır?",
        "steps": [
          "Karasal iklimi belirle.",
          "Mevsimlik yağış düzenini düşün.",
          "Buğdayın şartlarıyla eşleştir."
        ],
        "pitfall": "Bir yılın üretim sırasını değişmez bilgi sanma."
      },
      {
        "title": "Çay ve zeytin",
        "text": "Rize’nin nemli kıyı iklimi çay tarımına uygundur. Zeytin Akdeniz iklimine uyumludur; yağlık ve sofralık olarak değerlendirilir.",
        "rule": "Çay: nemli kıyı; zeytin: Akdeniz",
        "example": "Rize ile hangi ürünü ilişkilendirirsin?",
        "steps": [
          "Yağış rejimini düşün.",
          "Çayın nem ihtiyacını belirle.",
          "Çayı seç."
        ],
        "pitfall": "Bir ürünü tek bir ile özgü sanma."
      },
      {
        "title": "Verim",
        "text": "İklim, su ve toprak doğal koşullardır. Sulama ve kaliteli tohum üreticinin uygulamalarıdır. Aynı alanda daha fazla ürün elde edilirse birim alan verimi artar.",
        "rule": "Verim = üretim / alan",
        "example": "10 hektarda 30 ton yerine 40 ton üretilirse?",
        "steps": [
          "30/10=3 ton/ha.",
          "40/10=4 ton/ha.",
          "Artış 1 ton/ha."
        ],
        "pitfall": "Toplam üretim ile verimi karıştırma."
      }
    ]
  },
  {
    "id": "stock",
    "subject": "Coğrafya",
    "unit": "Türkiye ekonomisi",
    "title": "Türkiye’de hayvancılık",
    "summary": "Mera, ahır ve doğal yem.",
    "source": "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/cografya/11/unite2/bolum2/files/basic-html/page49.html",
    "sourceName": "MEB · Coğrafya 11 · Büyükbaş",
    "sections": [
      {
        "title": "Küçükbaş",
        "text": "Bozkırdaki kısa ot örtüsü küçükbaş yetiştiriciliğini destekler. Mera koşulları bitki örtüsü ve yağışla ilişkilidir.",
        "rule": "Bozkır → küçükbaş için uygun mera",
        "example": "Kısa otlu step alanında hangi faaliyet elverişlidir?",
        "steps": [
          "Ot örtüsünü tanı.",
          "Mera ilişkisini kur.",
          "Küçükbaşı seç."
        ],
        "pitfall": "Tek bir bölgede yalnız bir tür yetişir deme."
      },
      {
        "title": "Büyükbaş",
        "text": "Kuzeydoğu Anadolu’nun serin, yağışlı yazları ve çayırları mera tipi sığır yetiştiriciliğine uygundur. Sığır başka bölgelerde de yetiştirilebilir.",
        "rule": "Çayır → sığır için doğal yem",
        "example": "Kuzeydoğu Anadolu’da çayırlar neyi destekler?",
        "steps": [
          "Bitki örtüsünü belirle.",
          "Yem imkânını düşün.",
          "Sığır yetiştiriciliğini seç."
        ],
        "pitfall": "Büyükbaşı yalnız bir bölgeyle sınırlama."
      },
      {
        "title": "Ahır yetiştiriciliği",
        "text": "Nüfusun yoğun olduğu Marmara, Ege, Akdeniz ve İç Anadolu’da ahır tipi sığır yetiştiriciliği de görülür. Barınak ve yemleme bu yöntemin önemli bileşenleridir.",
        "rule": "Mera ve ahır farklı üretim yöntemleridir",
        "example": "Mera sınırlıysa hangi yöntem düşünülebilir?",
        "steps": [
          "Doğal yem sınırını belirle.",
          "Kontrollü yemlemeyi düşün.",
          "Ahır yetiştiriciliğini seç."
        ],
        "pitfall": "Yöntemle hayvan türünü karıştırma."
      }
    ]
  },
  {
    "id": "energy",
    "subject": "Coğrafya",
    "unit": "Türkiye ekonomisi",
    "title": "Enerji kaynakları",
    "summary": "Kaynak sınıfları ve dönüşüm.",
    "source": "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/cografya/11/unite4/files/basic-html/page11.html",
    "sourceName": "MEB · Enerji kaynakları",
    "sections": [
      {
        "title": "Kaynak türleri",
        "text": "Güneş, rüzgâr, hidrolik ve jeotermal yenilenebilir kaynaklardır. Kömür, petrol ve doğal gaz fosil yakıtlardır; doğal oluşumları çok uzun sürer.",
        "rule": "Yenilenebilir ≠ fosil",
        "example": "Kömür ile rüzgâr aynı sınıfta mı?",
        "steps": [
          "Kömür fosildir.",
          "Rüzgâr yenilenebilirdir.",
          "Sınıflar farklıdır."
        ],
        "pitfall": "Yenilenebilirliği çevresel etkisizlikle eşitleme."
      },
      {
        "title": "Enerji dönüşümü",
        "text": "Rüzgâr türbinleri havanın hareketinden, hidroelektrik tesisleri sudan yararlanır. Jeotermal sistemlerde yer altındaki ısı kullanılır.",
        "rule": "Rüzgâr: hava; hidrolik: su; jeotermal: yer ısısı",
        "example": "Sıcak yer altı akışkanı hangi kaynaktır?",
        "steps": [
          "Isının yer altında olduğunu belirle.",
          "Güneş ve rüzgârdan ayır.",
          "Jeotermali seç."
        ],
        "pitfall": "Jeotermal ile güneş kolektörünü karıştırma."
      },
      {
        "title": "Kullanım",
        "text": "Jeotermal enerji ısıtma ve elektrik üretiminde kullanılabilir. Rüzgâr enerjisi türbinlerle elektrik enerjisine dönüştürülebilir. Kaynak potansiyeli ile üretilen elektrik farklı kavramlardır.",
        "rule": "Kaynak ≠ kullanım biçimi",
        "example": "Rüzgâr türbininin doğal girdisi nedir?",
        "steps": [
          "Kaynağı belirle.",
          "Hava hareketini düşün.",
          "Hareket enerjisini seç."
        ],
        "pitfall": "Kaynağı yıllık üretim miktarı sanma."
      }
    ]
  },
  {
    "id": "seljuk",
    "subject": "Tarih",
    "unit": "Türk-İslam tarihi",
    "title": "Büyük Selçuklu Devleti",
    "summary": "Kuruluş, Anadolu siyaseti, medreseler.",
    "source": "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/defterim/9/tarih/files/basic-html/page196.html",
    "sourceName": "MEB · Büyük Selçuklu",
    "sections": [
      {
        "title": "Kuruluş",
        "text": "Gaznelilere karşı 1040 Dandanakan başarısı Selçuklu Devleti’nin kuruluşuyla ilişkilidir. Tuğrul Bey 1055’te Bağdat’a sefer düzenledi.",
        "rule": "1040 Dandanakan; 1055 Bağdat",
        "example": "Dandanakan ile Bağdat seferi arasında kaç yıl vardır?",
        "steps": [
          "1040 ve 1055’i belirle.",
          "1055-1040 işlemini yap.",
          "15 yıl."
        ],
        "pitfall": "Dandanakan’ın karşı tarafını Bizans sanma."
      },
      {
        "title": "Anadolu siyaseti",
        "text": "1048 Pasinler ve 1071 Malazgirt, Selçukluların Anadolu siyasetinin önemli aşamalarıdır. Malazgirt Alp Arslan döneminde gerçekleşti; ardından Anadolu’da Türk beylikleri kuruldu.",
        "rule": "Pasinler önce, Malazgirt sonra",
        "example": "Malazgirt hangi hükümdar dönemindedir?",
        "steps": [
          "1071 yılını hatırla.",
          "Hükümdarı belirle.",
          "Alp Arslan’ı seç."
        ],
        "pitfall": "Anadolu’ya ilk Türk akınları 1071’de başladı deme."
      },
      {
        "title": "Medrese ve yönetim",
        "text": "Nizamülmülk devlet yönetimi ve eğitimle ilişkili bir vezirdir. Nizamiye medreseleri öğretim kurumlarıdır. Siyasetname yönetim düşüncesini incelemek için bir kaynaktır.",
        "rule": "Medrese: eğitim; Siyasetname: yönetim",
        "example": "Eğitim kurumunu araştıran biri neyi inceler?",
        "steps": [
          "Araştırma konusunu belirle.",
          "Medresenin işlevini hatırla.",
          "Nizamiye’yi seç."
        ],
        "pitfall": "Medreseyi askerî birlik sanma."
      }
    ]
  },
  {
    "id": "conquest",
    "subject": "Tarih",
    "unit": "Osmanlı tarihi",
    "title": "İstanbul’un fethi",
    "summary": "Nedenler, tarih ve sonuçlar.",
    "source": "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/kazanim_kavrama/10/tar/files/basic-html/page10.html",
    "sourceName": "MEB · İstanbul’un fethi",
    "sections": [
      {
        "title": "Stratejik konum",
        "text": "İstanbul Anadolu ile Rumeli arasındaki bağlantı ve deniz ulaşımı bakımından önemlidir. Osmanlı yönetimi iki yakadaki topraklar arasındaki bağı güçlendirmek istiyordu.",
        "rule": "Konum → ulaşım ve toprak bağlantısı",
        "example": "Fethin Anadolu-Rumeli açısından amacı nedir?",
        "steps": [
          "İki bölgenin konumunu düşün.",
          "Şehrin geçiş yollarını belirle.",
          "Toprak bağlantısını seç."
        ],
        "pitfall": "Neden ile sonucu karıştırma."
      },
      {
        "title": "1453",
        "text": "İstanbul 1453’te II. Mehmed döneminde Osmanlı yönetimine girdi. Hükümdar Fatih unvanıyla anıldı.",
        "rule": "1453 → II. Mehmed",
        "example": "Fetih hangi hükümdar dönemindedir?",
        "steps": [
          "Olayı tanı.",
          "Yılı belirle.",
          "II. Mehmed’i seç."
        ],
        "pitfall": "Fatih’i kuruluş hükümdarlarıyla karıştırma."
      },
      {
        "title": "Siyasi sonuç",
        "text": "Fetih sonrasında İstanbul başkent oldu ve Anadolu-Rumeli arasındaki bağlantı güçlendi. Şehrin kara ve deniz ulaşımındaki konumu Osmanlı açısından stratejik değer taşıdı.",
        "rule": "Fetih sonrası başkent: İstanbul",
        "example": "Başkent oluşu neden mi sonuç mu?",
        "steps": [
          "Fetih tarihini belirle.",
          "Başkent değişikliğinin sonradan olduğunu düşün.",
          "Sonuç olarak sınıflandır."
        ],
        "pitfall": "Tarihî gelişmeleri tek nedene indirgeme."
      }
    ]
  },
  {
    "id": "powerStats",
    "subject": "Genel kültür",
    "unit": "Tarihli resmî veriler",
    "title": "Türkiye’nin elektrik görünümü",
    "summary": "2025 üretimi ve Ekim 2026 kurulu güç.",
    "source": "https://www.enerji.gov.tr/bilgi-merkezi-enerji-elektrik?v=1.0.23",
    "sourceName": "ETKB · Elektrik · 21 Kasım 2026 güncellemesi",
    "sections": [
      {
        "title": "2025 üretimi",
        "text": "ETKB’nin 21 Kasım 2026 güncellemeli sayfasında 2025 elektrik üretimi için kömür %33,3, doğal gaz %22,3, hidrolik %15,7, güneş %11,9 ve rüzgâr %10,8 payları verilir.",
        "rule": "Dönem: 2025; ölçüt: üretim",
        "example": "Kömür ve doğal gazın toplam payı nedir?",
        "steps": [
          "33,3 ve 22,3’ü al.",
          "Topla: 55,6.",
          "Sonuç %55,6."
        ],
        "pitfall": "Üretim payını kapasite payı sanma."
      },
      {
        "title": "Ekim 2026 kapasitesi",
        "text": "Bakanlığın Ekim 2026 sonu verisinde toplam kurulu güç 128.333 MW; hidrolik payı %25,2, güneş %22,7 ve doğal gaz %19,3 olarak bildirilmiştir.",
        "rule": "Kurulu güç birimi: MW",
        "example": "Hidrolik ve güneş payı farkı nedir?",
        "steps": [
          "25,2 ve 22,7’yi al.",
          "Çıkar: 2,5.",
          "2,5 yüzde puan."
        ],
        "pitfall": "MW ile yıllık enerji miktarını eşitleme."
      },
      {
        "title": "Ölçüt okuma",
        "text": "Kurulu güç payı ile gerçekleşen elektrik üretimi payı farklı göstergelerdir. Verinin dönemini, ölçütünü ve kaynağını birlikte kontrol etmek gerekir.",
        "rule": "Ölçüt + dönem + kaynak",
        "example": "Güneşin 2025 üretim payı ve 2026 kapasite payı aynı gösterge mi?",
        "steps": [
          "İlk ölçüt üretim.",
          "İkinci ölçüt kapasite.",
          "Doğrudan üretim artışı çıkarma."
        ],
        "pitfall": "Farklı ölçütlerden büyüme oranı hesaplama."
      }
    ]
  }
];
const questions039=[
  {
    "id": "ag3901",
    "topic": "agri",
    "difficulty": "Kolay",
    "prompt": "Rize’nin yağışlı kıyı koşulları hangi ürünle ilişkilidir?",
    "options": [
      "Çay",
      "Buğday",
      "Zeytin",
      "Arpa",
      "Mercimek"
    ],
    "answer": 0,
    "solution": "Çay nemli kıyı şartlarına uygundur.",
    "hint": "Konu anlatımında ilgili kavramı veya veri dönemini belirle.",
    "feedback": [
      "",
      "Çay nemli kıyı şartlarına uygundur.",
      "Çay nemli kıyı şartlarına uygundur.",
      "Çay nemli kıyı şartlarına uygundur.",
      "Çay nemli kıyı şartlarına uygundur."
    ],
    "sourceStatus": "reference-reviewed",
    "sourceRefs": [
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/cografya/11/unite2/bolum2/files/basic-html/page34.html",
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/cografya/11/unite2/bolum2/files/basic-html/page41.html",
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/beceri_temelli/11/cografya/files/basic-html/page67.html"
    ]
  },
  {
    "id": "ag3902",
    "topic": "agri",
    "difficulty": "Kolay",
    "prompt": "Akdeniz iklimine uyumlu, yağlık ve sofralık değerlendirilen ürün hangisidir?",
    "options": [
      "Çavdar",
      "Zeytin",
      "Çay",
      "Arpa",
      "Yulaf"
    ],
    "answer": 1,
    "solution": "Zeytin iki amaçla kullanılabilir.",
    "hint": "Konu anlatımında ilgili kavramı veya veri dönemini belirle.",
    "feedback": [
      "Zeytin iki amaçla kullanılabilir.",
      "",
      "Zeytin iki amaçla kullanılabilir.",
      "Zeytin iki amaçla kullanılabilir.",
      "Zeytin iki amaçla kullanılabilir."
    ],
    "sourceStatus": "reference-reviewed",
    "sourceRefs": [
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/cografya/11/unite2/bolum2/files/basic-html/page34.html",
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/cografya/11/unite2/bolum2/files/basic-html/page41.html",
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/beceri_temelli/11/cografya/files/basic-html/page67.html"
    ]
  },
  {
    "id": "ag3903",
    "topic": "agri",
    "difficulty": "Orta",
    "prompt": "Buğday için elverişli mevsim düzeni hangisidir?",
    "options": [
      "Yıl boyu don",
      "Hasatta sürekli yağış",
      "İlkbahar yağışı ve yaz kuraklığı",
      "Yıl boyu kar",
      "Tüm yıl yağışsızlık"
    ],
    "answer": 2,
    "solution": "Büyüme ve olgunlaşma farklı su koşulları gerektirir.",
    "hint": "Konu anlatımında ilgili kavramı veya veri dönemini belirle.",
    "feedback": [
      "Büyüme ve olgunlaşma farklı su koşulları gerektirir.",
      "Büyüme ve olgunlaşma farklı su koşulları gerektirir.",
      "",
      "Büyüme ve olgunlaşma farklı su koşulları gerektirir.",
      "Büyüme ve olgunlaşma farklı su koşulları gerektirir."
    ],
    "sourceStatus": "reference-reviewed",
    "sourceRefs": [
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/cografya/11/unite2/bolum2/files/basic-html/page34.html",
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/cografya/11/unite2/bolum2/files/basic-html/page41.html",
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/beceri_temelli/11/cografya/files/basic-html/page67.html"
    ]
  },
  {
    "id": "ag3904",
    "topic": "agri",
    "difficulty": "Orta",
    "prompt": "Hangisi üreticinin uyguladığı bir tarım önlemidir?",
    "options": [
      "Enlem",
      "Yükselti",
      "Yağış rejimi",
      "Sulama sistemi kurmak",
      "Doğal toprak oluşumu"
    ],
    "answer": 3,
    "solution": "Sulama insan müdahalesidir.",
    "hint": "Konu anlatımında ilgili kavramı veya veri dönemini belirle.",
    "feedback": [
      "Sulama insan müdahalesidir.",
      "Sulama insan müdahalesidir.",
      "Sulama insan müdahalesidir.",
      "",
      "Sulama insan müdahalesidir."
    ],
    "sourceStatus": "reference-reviewed",
    "sourceRefs": [
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/cografya/11/unite2/bolum2/files/basic-html/page34.html",
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/cografya/11/unite2/bolum2/files/basic-html/page41.html",
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/beceri_temelli/11/cografya/files/basic-html/page67.html"
    ]
  },
  {
    "id": "ag3905",
    "topic": "agri",
    "difficulty": "Zor",
    "prompt": "15 hektarda üretim 45 tondan 60 tona çıkarsa hektar başına verim kaç ton artar?",
    "options": [
      "0,5",
      "2",
      "3",
      "15",
      "1"
    ],
    "answer": 4,
    "solution": "60/15−45/15=1.",
    "hint": "Konu anlatımında ilgili kavramı veya veri dönemini belirle.",
    "feedback": [
      "60/15−45/15=1.",
      "60/15−45/15=1.",
      "60/15−45/15=1.",
      "60/15−45/15=1.",
      ""
    ],
    "sourceStatus": "reference-reviewed",
    "sourceRefs": [
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/cografya/11/unite2/bolum2/files/basic-html/page34.html",
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/cografya/11/unite2/bolum2/files/basic-html/page41.html",
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/beceri_temelli/11/cografya/files/basic-html/page67.html"
    ]
  },
  {
    "id": "ag3906",
    "topic": "agri",
    "difficulty": "Zor",
    "prompt": "Üretim sıralamasını değerlendirirken en güvenilir yol hangisidir?",
    "options": [
      "İlgili yılın resmî üretim verisini incelemek",
      "Eski sırayı sabit kabul etmek",
      "Yalnız il nüfusuna bakmak",
      "Sadece ekim alanına bakmak",
      "İklimi tek ölçüt almak"
    ],
    "answer": 0,
    "solution": "Üretim yıllara ve verime göre değişebilir.",
    "hint": "Konu anlatımında ilgili kavramı veya veri dönemini belirle.",
    "feedback": [
      "",
      "Üretim yıllara ve verime göre değişebilir.",
      "Üretim yıllara ve verime göre değişebilir.",
      "Üretim yıllara ve verime göre değişebilir.",
      "Üretim yıllara ve verime göre değişebilir."
    ],
    "sourceStatus": "reference-reviewed",
    "sourceRefs": [
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/cografya/11/unite2/bolum2/files/basic-html/page34.html",
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/cografya/11/unite2/bolum2/files/basic-html/page41.html",
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/beceri_temelli/11/cografya/files/basic-html/page67.html"
    ]
  },
  {
    "id": "hv3901",
    "topic": "stock",
    "difficulty": "Kolay",
    "prompt": "Bozkırın kısa otları hangi faaliyet için uygun mera sağlar?",
    "options": [
      "Deniz balıkçılığı",
      "Küçükbaş yetiştiriciliği",
      "Çay tarımı",
      "Ormancılık",
      "İpek dokumacılığı"
    ],
    "answer": 1,
    "solution": "Kısa otlar küçükbaş için uygun yem kaynağıdır.",
    "hint": "Konu anlatımında ilgili kavramı veya veri dönemini belirle.",
    "feedback": [
      "Kısa otlar küçükbaş için uygun yem kaynağıdır.",
      "",
      "Kısa otlar küçükbaş için uygun yem kaynağıdır.",
      "Kısa otlar küçükbaş için uygun yem kaynağıdır.",
      "Kısa otlar küçükbaş için uygun yem kaynağıdır."
    ],
    "sourceStatus": "reference-reviewed",
    "sourceRefs": [
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/cografya/11/unite2/bolum2/files/basic-html/page49.html",
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/elazig-telafi/cografya/files/basic-html/page47.html"
    ]
  },
  {
    "id": "hv3902",
    "topic": "stock",
    "difficulty": "Kolay",
    "prompt": "Kuzeydoğu Anadolu çayırları hangi hayvanın mera tipi yetiştiriciliğini destekler?",
    "options": [
      "Hindi",
      "Levrek",
      "Sığır",
      "İpek böceği",
      "Arı"
    ],
    "answer": 2,
    "solution": "Çayırlar sığırcılığa uygun doğal yem sunar.",
    "hint": "Konu anlatımında ilgili kavramı veya veri dönemini belirle.",
    "feedback": [
      "Çayırlar sığırcılığa uygun doğal yem sunar.",
      "Çayırlar sığırcılığa uygun doğal yem sunar.",
      "",
      "Çayırlar sığırcılığa uygun doğal yem sunar.",
      "Çayırlar sığırcılığa uygun doğal yem sunar."
    ],
    "sourceStatus": "reference-reviewed",
    "sourceRefs": [
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/cografya/11/unite2/bolum2/files/basic-html/page49.html",
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/elazig-telafi/cografya/files/basic-html/page47.html"
    ]
  },
  {
    "id": "hv3903",
    "topic": "stock",
    "difficulty": "Orta",
    "prompt": "Ahır tipi yetiştiricilikte hangisi önemlidir?",
    "options": [
      "Deniz tuzluluğu",
      "Okyanus akıntısı",
      "Volkanik krater",
      "Barınak ve kontrollü yemleme",
      "Kar çizgisi"
    ],
    "answer": 3,
    "solution": "Ahırda yemleme ve barınak düzenlenir.",
    "hint": "Konu anlatımında ilgili kavramı veya veri dönemini belirle.",
    "feedback": [
      "Ahırda yemleme ve barınak düzenlenir.",
      "Ahırda yemleme ve barınak düzenlenir.",
      "Ahırda yemleme ve barınak düzenlenir.",
      "",
      "Ahırda yemleme ve barınak düzenlenir."
    ],
    "sourceStatus": "reference-reviewed",
    "sourceRefs": [
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/cografya/11/unite2/bolum2/files/basic-html/page49.html",
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/elazig-telafi/cografya/files/basic-html/page47.html"
    ]
  },
  {
    "id": "hv3904",
    "topic": "stock",
    "difficulty": "Orta",
    "prompt": "Mera hayvancılığını doğrudan etkileyen doğal koşul hangisidir?",
    "options": [
      "İl plaka kodu",
      "Yerel saat",
      "Belediye adı",
      "Gümrük kodu",
      "Doğal ot örtüsü"
    ],
    "answer": 4,
    "solution": "Ot örtüsü doğal yem imkânını belirler.",
    "hint": "Konu anlatımında ilgili kavramı veya veri dönemini belirle.",
    "feedback": [
      "Ot örtüsü doğal yem imkânını belirler.",
      "Ot örtüsü doğal yem imkânını belirler.",
      "Ot örtüsü doğal yem imkânını belirler.",
      "Ot örtüsü doğal yem imkânını belirler.",
      ""
    ],
    "sourceStatus": "reference-reviewed",
    "sourceRefs": [
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/cografya/11/unite2/bolum2/files/basic-html/page49.html",
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/elazig-telafi/cografya/files/basic-html/page47.html"
    ]
  },
  {
    "id": "hv3905",
    "topic": "stock",
    "difficulty": "Zor",
    "prompt": "Sığırın hem çayırlı hem yoğun nüfuslu alanlarda yetiştirilmesi neyi gösterir?",
    "options": [
      "Aynı tür farklı üretim yöntemleriyle yetiştirilebilir",
      "Sığır yalnız merada yaşar",
      "İklim her yerde aynıdır",
      "Ahır mera ile özdeştir",
      "Nüfus her yerde eşittir"
    ],
    "answer": 0,
    "solution": "Mera ve ahır farklı yöntemlerdir.",
    "hint": "Konu anlatımında ilgili kavramı veya veri dönemini belirle.",
    "feedback": [
      "",
      "Mera ve ahır farklı yöntemlerdir.",
      "Mera ve ahır farklı yöntemlerdir.",
      "Mera ve ahır farklı yöntemlerdir.",
      "Mera ve ahır farklı yöntemlerdir."
    ],
    "sourceStatus": "reference-reviewed",
    "sourceRefs": [
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/cografya/11/unite2/bolum2/files/basic-html/page49.html",
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/elazig-telafi/cografya/files/basic-html/page47.html"
    ]
  },
  {
    "id": "hv3906",
    "topic": "stock",
    "difficulty": "Zor",
    "prompt": "Merası sınırlı fakat yem tedariki güçlü bir yerde hangi yöntem düşünülebilir?",
    "options": [
      "Yalnız balıkçılık",
      "Ahır yetiştiriciliği",
      "Hayvancılığı bırakmak",
      "Sadece doğal meraya dayanmak",
      "Yemsiz yetiştiricilik"
    ],
    "answer": 1,
    "solution": "Kontrollü yemleme mera bağımlılığını azaltabilir.",
    "hint": "Konu anlatımında ilgili kavramı veya veri dönemini belirle.",
    "feedback": [
      "Kontrollü yemleme mera bağımlılığını azaltabilir.",
      "",
      "Kontrollü yemleme mera bağımlılığını azaltabilir.",
      "Kontrollü yemleme mera bağımlılığını azaltabilir.",
      "Kontrollü yemleme mera bağımlılığını azaltabilir."
    ],
    "sourceStatus": "reference-reviewed",
    "sourceRefs": [
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/cografya/11/unite2/bolum2/files/basic-html/page49.html",
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/elazig-telafi/cografya/files/basic-html/page47.html"
    ]
  },
  {
    "id": "en3901",
    "topic": "energy",
    "difficulty": "Kolay",
    "prompt": "Hangisi yenilenemeyen fosil enerji kaynağıdır?",
    "options": [
      "Rüzgâr",
      "Güneş",
      "Kömür",
      "Jeotermal",
      "Hidrolik"
    ],
    "answer": 2,
    "solution": "Kömür fosil yakıttır.",
    "hint": "Konu anlatımında ilgili kavramı veya veri dönemini belirle.",
    "feedback": [
      "Kömür fosil yakıttır.",
      "Kömür fosil yakıttır.",
      "",
      "Kömür fosil yakıttır.",
      "Kömür fosil yakıttır."
    ],
    "sourceStatus": "reference-reviewed",
    "sourceRefs": [
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/cografya/11/unite4/files/basic-html/page11.html",
      "https://www.enerji.gov.tr/bilgi-merkezi-enerji-ruzgar",
      "https://enerji.gov.tr/bilgi-merkezi-enerji-jeotermal"
    ]
  },
  {
    "id": "en3902",
    "topic": "energy",
    "difficulty": "Kolay",
    "prompt": "Yerin ısısından yararlanan enerji kaynağı hangisidir?",
    "options": [
      "Petrol",
      "Rüzgâr",
      "Güneş",
      "Jeotermal",
      "Kömür"
    ],
    "answer": 3,
    "solution": "Jeotermal yer altı ısısıyla ilişkilidir.",
    "hint": "Konu anlatımında ilgili kavramı veya veri dönemini belirle.",
    "feedback": [
      "Jeotermal yer altı ısısıyla ilişkilidir.",
      "Jeotermal yer altı ısısıyla ilişkilidir.",
      "Jeotermal yer altı ısısıyla ilişkilidir.",
      "",
      "Jeotermal yer altı ısısıyla ilişkilidir."
    ],
    "sourceStatus": "reference-reviewed",
    "sourceRefs": [
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/cografya/11/unite4/files/basic-html/page11.html",
      "https://www.enerji.gov.tr/bilgi-merkezi-enerji-ruzgar",
      "https://enerji.gov.tr/bilgi-merkezi-enerji-jeotermal"
    ]
  },
  {
    "id": "en3903",
    "topic": "energy",
    "difficulty": "Orta",
    "prompt": "Hidroelektrik üretiminin doğal girdisi hangisidir?",
    "options": [
      "Kömür",
      "Doğal gaz",
      "Uranyum",
      "Petrol",
      "Su"
    ],
    "answer": 4,
    "solution": "Hidrolik enerji suya dayanır.",
    "hint": "Konu anlatımında ilgili kavramı veya veri dönemini belirle.",
    "feedback": [
      "Hidrolik enerji suya dayanır.",
      "Hidrolik enerji suya dayanır.",
      "Hidrolik enerji suya dayanır.",
      "Hidrolik enerji suya dayanır.",
      ""
    ],
    "sourceStatus": "reference-reviewed",
    "sourceRefs": [
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/cografya/11/unite4/files/basic-html/page11.html",
      "https://www.enerji.gov.tr/bilgi-merkezi-enerji-ruzgar",
      "https://enerji.gov.tr/bilgi-merkezi-enerji-jeotermal"
    ]
  },
  {
    "id": "en3904",
    "topic": "energy",
    "difficulty": "Orta",
    "prompt": "Rüzgâr türbininin doğal enerji girdisi nedir?",
    "options": [
      "Havanın hareketi",
      "Kayaç çözünmesi",
      "Tuz çökelmesi",
      "Kömür oluşumu",
      "Toprak donması"
    ],
    "answer": 0,
    "solution": "Türbin hava hareketinden yararlanır.",
    "hint": "Konu anlatımında ilgili kavramı veya veri dönemini belirle.",
    "feedback": [
      "",
      "Türbin hava hareketinden yararlanır.",
      "Türbin hava hareketinden yararlanır.",
      "Türbin hava hareketinden yararlanır.",
      "Türbin hava hareketinden yararlanır."
    ],
    "sourceStatus": "reference-reviewed",
    "sourceRefs": [
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/cografya/11/unite4/files/basic-html/page11.html",
      "https://www.enerji.gov.tr/bilgi-merkezi-enerji-ruzgar",
      "https://enerji.gov.tr/bilgi-merkezi-enerji-jeotermal"
    ]
  },
  {
    "id": "en3905",
    "topic": "energy",
    "difficulty": "Zor",
    "prompt": "Hangi ikili bütünüyle yenilenebilir kaynaklardan oluşur?",
    "options": [
      "Kömür ve petrol",
      "Güneş ve jeotermal",
      "Doğal gaz ve güneş",
      "Petrol ve hidrolik",
      "Kömür ve rüzgâr"
    ],
    "answer": 1,
    "solution": "Güneş ve jeotermal yenilenebilir kaynaklardır.",
    "hint": "Konu anlatımında ilgili kavramı veya veri dönemini belirle.",
    "feedback": [
      "Güneş ve jeotermal yenilenebilir kaynaklardır.",
      "",
      "Güneş ve jeotermal yenilenebilir kaynaklardır.",
      "Güneş ve jeotermal yenilenebilir kaynaklardır.",
      "Güneş ve jeotermal yenilenebilir kaynaklardır."
    ],
    "sourceStatus": "reference-reviewed",
    "sourceRefs": [
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/cografya/11/unite4/files/basic-html/page11.html",
      "https://www.enerji.gov.tr/bilgi-merkezi-enerji-ruzgar",
      "https://enerji.gov.tr/bilgi-merkezi-enerji-jeotermal"
    ]
  },
  {
    "id": "en3906",
    "topic": "energy",
    "difficulty": "Zor",
    "prompt": "Bir kaynağın yenilenebilir olması tek başına neyi garanti etmez?",
    "options": [
      "Yenilenebilir grupta sayılmasını",
      "Fosil yakıt olmamasını",
      "Tesisin hiçbir çevresel etkisinin olmamasını",
      "Doğal süreçle yenilenmesini",
      "Kaynak sınıfının yenilenebilirliğini"
    ],
    "answer": 2,
    "solution": "Çevresel etki ayrıca değerlendirilmelidir.",
    "hint": "Konu anlatımında ilgili kavramı veya veri dönemini belirle.",
    "feedback": [
      "Çevresel etki ayrıca değerlendirilmelidir.",
      "Çevresel etki ayrıca değerlendirilmelidir.",
      "",
      "Çevresel etki ayrıca değerlendirilmelidir.",
      "Çevresel etki ayrıca değerlendirilmelidir."
    ],
    "sourceStatus": "reference-reviewed",
    "sourceRefs": [
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/cografya/11/unite4/files/basic-html/page11.html",
      "https://www.enerji.gov.tr/bilgi-merkezi-enerji-ruzgar",
      "https://enerji.gov.tr/bilgi-merkezi-enerji-jeotermal"
    ]
  },
  {
    "id": "sl3901",
    "topic": "seljuk",
    "difficulty": "Kolay",
    "prompt": "Büyük Selçuklu kuruluşuyla ilişkilendirilen 1040 savaşı hangisidir?",
    "options": [
      "Pasinler",
      "Malazgirt",
      "Miryokefalon",
      "Dandanakan",
      "Kösedağ"
    ],
    "answer": 3,
    "solution": "Dandanakan Gaznelilere karşı kazanıldı.",
    "hint": "Konu anlatımında ilgili kavramı veya veri dönemini belirle.",
    "feedback": [
      "Dandanakan Gaznelilere karşı kazanıldı.",
      "Dandanakan Gaznelilere karşı kazanıldı.",
      "Dandanakan Gaznelilere karşı kazanıldı.",
      "",
      "Dandanakan Gaznelilere karşı kazanıldı."
    ],
    "sourceStatus": "reference-reviewed",
    "sourceRefs": [
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/defterim/9/tarih/files/basic-html/page196.html",
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/tarih/9/unite6/files/basic-html/page27.html",
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/calisma_defteri/f8/9/tarih/files/basic-html/page15.html"
    ]
  },
  {
    "id": "sl3902",
    "topic": "seljuk",
    "difficulty": "Kolay",
    "prompt": "1071 Malazgirt zaferi hangi hükümdar dönemindedir?",
    "options": [
      "Tuğrul Bey",
      "Orhan Gazi",
      "II. Mehmed",
      "Osman Gazi",
      "Alp Arslan"
    ],
    "answer": 4,
    "solution": "Malazgirt Alp Arslan dönemindedir.",
    "hint": "Konu anlatımında ilgili kavramı veya veri dönemini belirle.",
    "feedback": [
      "Malazgirt Alp Arslan dönemindedir.",
      "Malazgirt Alp Arslan dönemindedir.",
      "Malazgirt Alp Arslan dönemindedir.",
      "Malazgirt Alp Arslan dönemindedir.",
      ""
    ],
    "sourceStatus": "reference-reviewed",
    "sourceRefs": [
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/defterim/9/tarih/files/basic-html/page196.html",
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/tarih/9/unite6/files/basic-html/page27.html",
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/calisma_defteri/f8/9/tarih/files/basic-html/page15.html"
    ]
  },
  {
    "id": "sl3903",
    "topic": "seljuk",
    "difficulty": "Orta",
    "prompt": "Tuğrul Bey’in 1055 seferi hangi şehre yönelmiştir?",
    "options": [
      "Bağdat",
      "Bursa",
      "Edirne",
      "İznik",
      "İstanbul"
    ],
    "answer": 0,
    "solution": "1055 Bağdat seferi Tuğrul Bey dönemindedir.",
    "hint": "Konu anlatımında ilgili kavramı veya veri dönemini belirle.",
    "feedback": [
      "",
      "1055 Bağdat seferi Tuğrul Bey dönemindedir.",
      "1055 Bağdat seferi Tuğrul Bey dönemindedir.",
      "1055 Bağdat seferi Tuğrul Bey dönemindedir.",
      "1055 Bağdat seferi Tuğrul Bey dönemindedir."
    ],
    "sourceStatus": "reference-reviewed",
    "sourceRefs": [
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/defterim/9/tarih/files/basic-html/page196.html",
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/tarih/9/unite6/files/basic-html/page27.html",
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/calisma_defteri/f8/9/tarih/files/basic-html/page15.html"
    ]
  },
  {
    "id": "sl3904",
    "topic": "seljuk",
    "difficulty": "Orta",
    "prompt": "Nizamiye medreselerinin temel işlevi hangi alandadır?",
    "options": [
      "Deniz taşımacılığı",
      "Eğitim",
      "Para basımı",
      "Maden çıkarma",
      "Sulama"
    ],
    "answer": 1,
    "solution": "Medreseler öğretim kurumlarıdır.",
    "hint": "Konu anlatımında ilgili kavramı veya veri dönemini belirle.",
    "feedback": [
      "Medreseler öğretim kurumlarıdır.",
      "",
      "Medreseler öğretim kurumlarıdır.",
      "Medreseler öğretim kurumlarıdır.",
      "Medreseler öğretim kurumlarıdır."
    ],
    "sourceStatus": "reference-reviewed",
    "sourceRefs": [
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/defterim/9/tarih/files/basic-html/page196.html",
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/tarih/9/unite6/files/basic-html/page27.html",
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/calisma_defteri/f8/9/tarih/files/basic-html/page15.html"
    ]
  },
  {
    "id": "sl3905",
    "topic": "seljuk",
    "difficulty": "Zor",
    "prompt": "Hangisi eskiden yeniye doğru sıralanmıştır?",
    "options": [
      "Pasinler – Dandanakan – Malazgirt",
      "Malazgirt – Dandanakan – Pasinler",
      "Dandanakan – Pasinler – Malazgirt",
      "Malazgirt – Pasinler – Dandanakan",
      "Dandanakan – Malazgirt – Pasinler"
    ],
    "answer": 2,
    "solution": "1040, 1048, 1071.",
    "hint": "Konu anlatımında ilgili kavramı veya veri dönemini belirle.",
    "feedback": [
      "1040, 1048, 1071.",
      "1040, 1048, 1071.",
      "",
      "1040, 1048, 1071.",
      "1040, 1048, 1071."
    ],
    "sourceStatus": "reference-reviewed",
    "sourceRefs": [
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/defterim/9/tarih/files/basic-html/page196.html",
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/tarih/9/unite6/files/basic-html/page27.html",
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/calisma_defteri/f8/9/tarih/files/basic-html/page15.html"
    ]
  },
  {
    "id": "sl3906",
    "topic": "seljuk",
    "difficulty": "Zor",
    "prompt": "Siyasetname ve Nizamiye medreseleri hangi iki alana ışık tutar?",
    "options": [
      "Yalnız coğrafya",
      "Yalnız denizcilik",
      "Yalnız tarım",
      "Yönetim ve eğitim",
      "Yalnız madencilik"
    ],
    "answer": 3,
    "solution": "Eser yönetim, medrese eğitimle ilişkilidir.",
    "hint": "Konu anlatımında ilgili kavramı veya veri dönemini belirle.",
    "feedback": [
      "Eser yönetim, medrese eğitimle ilişkilidir.",
      "Eser yönetim, medrese eğitimle ilişkilidir.",
      "Eser yönetim, medrese eğitimle ilişkilidir.",
      "",
      "Eser yönetim, medrese eğitimle ilişkilidir."
    ],
    "sourceStatus": "reference-reviewed",
    "sourceRefs": [
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/defterim/9/tarih/files/basic-html/page196.html",
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/tarih/9/unite6/files/basic-html/page27.html",
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/calisma_defteri/f8/9/tarih/files/basic-html/page15.html"
    ]
  },
  {
    "id": "ft3901",
    "topic": "conquest",
    "difficulty": "Kolay",
    "prompt": "İstanbul hangi yılda Osmanlı yönetimine girmiştir?",
    "options": [
      "1326",
      "1331",
      "1402",
      "1520",
      "1453"
    ],
    "answer": 4,
    "solution": "Fetih 1453’te gerçekleşti.",
    "hint": "Konu anlatımında ilgili kavramı veya veri dönemini belirle.",
    "feedback": [
      "Fetih 1453’te gerçekleşti.",
      "Fetih 1453’te gerçekleşti.",
      "Fetih 1453’te gerçekleşti.",
      "Fetih 1453’te gerçekleşti.",
      ""
    ],
    "sourceStatus": "reference-reviewed",
    "sourceRefs": [
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/kazanim_kavrama/10/tar/files/basic-html/page10.html",
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/defterim/10/tarih/files/basic-html/page212.html"
    ]
  },
  {
    "id": "ft3902",
    "topic": "conquest",
    "difficulty": "Kolay",
    "prompt": "İstanbul’un fethi hangi hükümdar dönemindedir?",
    "options": [
      "II. Mehmed",
      "Osman Gazi",
      "Orhan Gazi",
      "I. Murad",
      "II. Bayezid"
    ],
    "answer": 0,
    "solution": "II. Mehmed Fatih unvanıyla anılır.",
    "hint": "Konu anlatımında ilgili kavramı veya veri dönemini belirle.",
    "feedback": [
      "",
      "II. Mehmed Fatih unvanıyla anılır.",
      "II. Mehmed Fatih unvanıyla anılır.",
      "II. Mehmed Fatih unvanıyla anılır.",
      "II. Mehmed Fatih unvanıyla anılır."
    ],
    "sourceStatus": "reference-reviewed",
    "sourceRefs": [
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/kazanim_kavrama/10/tar/files/basic-html/page10.html",
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/defterim/10/tarih/files/basic-html/page212.html"
    ]
  },
  {
    "id": "ft3903",
    "topic": "conquest",
    "difficulty": "Orta",
    "prompt": "Fethin toprak bağlantısı bakımından amacı hangisidir?",
    "options": [
      "Anadolu’dan çekilmek",
      "Anadolu ile Rumeli arasındaki bağı güçlendirmek",
      "Bursa’yı Bizans’a vermek",
      "Rumeli’yi terk etmek",
      "Deniz ticaretinden vazgeçmek"
    ],
    "answer": 1,
    "solution": "İstanbul iki bölge arasındaki bağlantı için önemlidir.",
    "hint": "Konu anlatımında ilgili kavramı veya veri dönemini belirle.",
    "feedback": [
      "İstanbul iki bölge arasındaki bağlantı için önemlidir.",
      "",
      "İstanbul iki bölge arasındaki bağlantı için önemlidir.",
      "İstanbul iki bölge arasındaki bağlantı için önemlidir.",
      "İstanbul iki bölge arasındaki bağlantı için önemlidir."
    ],
    "sourceStatus": "reference-reviewed",
    "sourceRefs": [
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/kazanim_kavrama/10/tar/files/basic-html/page10.html",
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/defterim/10/tarih/files/basic-html/page212.html"
    ]
  },
  {
    "id": "ft3904",
    "topic": "conquest",
    "difficulty": "Orta",
    "prompt": "Hangisi fethin siyasi sonuçlarındandır?",
    "options": [
      "Selçuklu Devleti’nin kurulması",
      "Dandanakan’ın kazanılması",
      "İstanbul’un başkent olması",
      "Osmanlı Beyliği’nin kurulması",
      "İznik’in alınması"
    ],
    "answer": 2,
    "solution": "İstanbul fetih sonrasında başkent oldu.",
    "hint": "Konu anlatımında ilgili kavramı veya veri dönemini belirle.",
    "feedback": [
      "İstanbul fetih sonrasında başkent oldu.",
      "İstanbul fetih sonrasında başkent oldu.",
      "",
      "İstanbul fetih sonrasında başkent oldu.",
      "İstanbul fetih sonrasında başkent oldu."
    ],
    "sourceStatus": "reference-reviewed",
    "sourceRefs": [
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/kazanim_kavrama/10/tar/files/basic-html/page10.html",
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/defterim/10/tarih/files/basic-html/page212.html"
    ]
  },
  {
    "id": "ft3905",
    "topic": "conquest",
    "difficulty": "Zor",
    "prompt": "İstanbul’un stratejik değerini hangi özellik açıklar?",
    "options": [
      "Denizden uzaklık",
      "İç bölge platosu olması",
      "Ticaret yollarından kopukluk",
      "Kara ve deniz ulaşım yollarının kesişmesi",
      "Yalnız tarım alanı olması"
    ],
    "answer": 3,
    "solution": "Şehrin konumu ulaşım ve ticaretle ilişkilidir.",
    "hint": "Konu anlatımında ilgili kavramı veya veri dönemini belirle.",
    "feedback": [
      "Şehrin konumu ulaşım ve ticaretle ilişkilidir.",
      "Şehrin konumu ulaşım ve ticaretle ilişkilidir.",
      "Şehrin konumu ulaşım ve ticaretle ilişkilidir.",
      "",
      "Şehrin konumu ulaşım ve ticaretle ilişkilidir."
    ],
    "sourceStatus": "reference-reviewed",
    "sourceRefs": [
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/kazanim_kavrama/10/tar/files/basic-html/page10.html",
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/defterim/10/tarih/files/basic-html/page212.html"
    ]
  },
  {
    "id": "ft3906",
    "topic": "conquest",
    "difficulty": "Zor",
    "prompt": "Bursa’nın alınması (1326) ile İstanbul’un fethi (1453) arasında kaç yıl vardır?",
    "options": [
      "117",
      "121",
      "137",
      "147",
      "127"
    ],
    "answer": 4,
    "solution": "1453−1326=127.",
    "hint": "Konu anlatımında ilgili kavramı veya veri dönemini belirle.",
    "feedback": [
      "1453−1326=127.",
      "1453−1326=127.",
      "1453−1326=127.",
      "1453−1326=127.",
      ""
    ],
    "sourceStatus": "reference-reviewed",
    "sourceRefs": [
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/kazanim_kavrama/10/tar/files/basic-html/page10.html",
      "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/defterim/10/tarih/files/basic-html/page212.html"
    ]
  },
  {
    "id": "pv3901",
    "topic": "powerStats",
    "difficulty": "Kolay",
    "prompt": "ETKB’nin 2025 elektrik üretimi verisinde kömürün payı nedir?",
    "options": [
      "%33,3",
      "%22,3",
      "%15,7",
      "%11,9",
      "%10,8"
    ],
    "answer": 0,
    "solution": "2025 üretiminde kömür %33,3’tür.",
    "hint": "Konu anlatımında ilgili kavramı veya veri dönemini belirle.",
    "feedback": [
      "",
      "2025 üretiminde kömür %33,3’tür.",
      "2025 üretiminde kömür %33,3’tür.",
      "2025 üretiminde kömür %33,3’tür.",
      "2025 üretiminde kömür %33,3’tür."
    ],
    "sourceStatus": "reference-reviewed",
    "sourceRefs": [
      "https://www.enerji.gov.tr/bilgi-merkezi-enerji-elektrik?v=1.0.23"
    ]
  },
  {
    "id": "pv3902",
    "topic": "powerStats",
    "difficulty": "Kolay",
    "prompt": "Ekim 2026 sonu toplam kurulu güç hangi birimle bildirilir?",
    "options": [
      "Ton",
      "MW",
      "Hektar",
      "Litre",
      "Kişi"
    ],
    "answer": 1,
    "solution": "Kurulu güç megavat olarak verilir.",
    "hint": "Konu anlatımında ilgili kavramı veya veri dönemini belirle.",
    "feedback": [
      "Kurulu güç megavat olarak verilir.",
      "",
      "Kurulu güç megavat olarak verilir.",
      "Kurulu güç megavat olarak verilir.",
      "Kurulu güç megavat olarak verilir."
    ],
    "sourceStatus": "reference-reviewed",
    "sourceRefs": [
      "https://www.enerji.gov.tr/bilgi-merkezi-enerji-elektrik?v=1.0.23"
    ]
  },
  {
    "id": "pv3903",
    "topic": "powerStats",
    "difficulty": "Orta",
    "prompt": "2025 üretiminde kömür ve doğal gazın toplam payı nedir?",
    "options": [
      "%45,2",
      "%56,5",
      "%55,6",
      "%50,6",
      "%48,9"
    ],
    "answer": 2,
    "solution": "33,3+22,3=55,6.",
    "hint": "Konu anlatımında ilgili kavramı veya veri dönemini belirle.",
    "feedback": [
      "33,3+22,3=55,6.",
      "33,3+22,3=55,6.",
      "",
      "33,3+22,3=55,6.",
      "33,3+22,3=55,6."
    ],
    "sourceStatus": "reference-reviewed",
    "sourceRefs": [
      "https://www.enerji.gov.tr/bilgi-merkezi-enerji-elektrik?v=1.0.23"
    ]
  },
  {
    "id": "pv3904",
    "topic": "powerStats",
    "difficulty": "Orta",
    "prompt": "Ekim 2026 kurulu güçte hidrolik ve güneş payı farkı kaç yüzde puandır?",
    "options": [
      "1,5",
      "3,5",
      "4,5",
      "2,5",
      "5,5"
    ],
    "answer": 3,
    "solution": "25,2−22,7=2,5.",
    "hint": "Konu anlatımında ilgili kavramı veya veri dönemini belirle.",
    "feedback": [
      "25,2−22,7=2,5.",
      "25,2−22,7=2,5.",
      "25,2−22,7=2,5.",
      "",
      "25,2−22,7=2,5."
    ],
    "sourceStatus": "reference-reviewed",
    "sourceRefs": [
      "https://www.enerji.gov.tr/bilgi-merkezi-enerji-elektrik?v=1.0.23"
    ]
  },
  {
    "id": "pv3905",
    "topic": "powerStats",
    "difficulty": "Zor",
    "prompt": "2025 üretiminde güneş ve rüzgâr payları toplamı kaçtır?",
    "options": [
      "%21,7",
      "%23,7",
      "%24,7",
      "%25,7",
      "%22,7"
    ],
    "answer": 4,
    "solution": "11,9+10,8=22,7.",
    "hint": "Konu anlatımında ilgili kavramı veya veri dönemini belirle.",
    "feedback": [
      "11,9+10,8=22,7.",
      "11,9+10,8=22,7.",
      "11,9+10,8=22,7.",
      "11,9+10,8=22,7.",
      ""
    ],
    "sourceStatus": "reference-reviewed",
    "sourceRefs": [
      "https://www.enerji.gov.tr/bilgi-merkezi-enerji-elektrik?v=1.0.23"
    ]
  },
  {
    "id": "pv3906",
    "topic": "powerStats",
    "difficulty": "Zor",
    "prompt": "2025 üretim payı ile Ekim 2026 kapasite payının farklı olması hangisini doğrudan kanıtlamaz?",
    "options": [
      "Yıllık üretimin aynı oranda arttığını",
      "Ölçütlerin farklı olduğunu",
      "Dönemlerin farklı olduğunu",
      "İki ayrı gösterge bulunduğunu",
      "Veri etiketlerinin önemli olduğunu"
    ],
    "answer": 0,
    "solution": "Üretim ve kapasite farklı göstergelerdir.",
    "hint": "Konu anlatımında ilgili kavramı veya veri dönemini belirle.",
    "feedback": [
      "",
      "Üretim ve kapasite farklı göstergelerdir.",
      "Üretim ve kapasite farklı göstergelerdir.",
      "Üretim ve kapasite farklı göstergelerdir.",
      "Üretim ve kapasite farklı göstergelerdir."
    ],
    "sourceStatus": "reference-reviewed",
    "sourceRefs": [
      "https://www.enerji.gov.tr/bilgi-merkezi-enerji-elektrik?v=1.0.23"
    ]
  }
];
educationContent.topics.push(...topics039);questionBank.push(...questions039);

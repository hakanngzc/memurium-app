// V0.4.5: original curriculum and questions.
const topics045=[
  {
    "id": "inequalities",
    "subject": "Matematik",
    "title": "Birinci dereceden eşitsizlikler",
    "source": "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/matematiktemelduzey/11/unite1/files/basic-html/page104.html",
    "sourceLabel": "MEB · Temel düzey matematik 11",
    "sections": [
      {
        "title": "Eşitsizliği çözme",
        "text": "Her iki tarafa aynı sayı eklenebilir veya çıkarılabilir. Pozitif sayıyla bölmede yön korunur.",
        "rule": "a < b ise a+c < b+c",
        "example": "3x+2 < 17",
        "steps": [
          "Her iki taraftan 2 çıkar: 3x < 15.",
          "3 ile böl: x < 5."
        ],
        "pitfall": "Sınır değeri 5 çözüme dahil değildir."
      },
      {
        "title": "Negatif katsayı",
        "text": "Negatif bir sayıyla çarpma veya bölmede eşitsizlik yön değiştirir.",
        "rule": "a < b, c < 0 ise ac > bc",
        "example": "−2x+7 ≥ 13",
        "steps": [
          "7 çıkar: −2x ≥ 6.",
          "−2 ile böl ve yönü değiştir: x ≤ −3."
        ],
        "pitfall": "Negatif bölenle yönü değiştirmeyi unutma."
      },
      {
        "title": "Aralık ve tam sayılar",
        "text": "Çift taraflı eşitsizlikte her üç ifadeye aynı işlemi uygula. Açık ve kapalı sınırları ayır.",
        "rule": "−3 < x ≤ 4: −3 hariç, 4 dahil",
        "example": "−4 < 2x+2 ≤ 10",
        "steps": [
          "Her taraftan 2 çıkar: −6 < 2x ≤ 8.",
          "2 ile böl: −3 < x ≤ 4."
        ],
        "pitfall": "Eşitsizlik sembolü ile eşitlik sembolünü karıştırma."
      }
    ]
  },
  {
    "id": "ottomanTimar",
    "subject": "Tarih",
    "title": "Osmanlı tımar sistemi",
    "source": "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/defterim/10/tarih/files/basic-html/page131.html",
    "sourceLabel": "MEB · Defterim Tarih 10",
    "sections": [
      {
        "title": "Miri arazi",
        "text": "Miri arazinin mülkiyeti devlete aittir. Reaya toprağı işler; tımar sahibi belirlenen gelirleri hizmet karşılığında toplar.",
        "rule": "Mülkiyet, kullanım ve vergi geliri farklı haklardır.",
        "example": "Tımar sahibi toprağın özel mülkiyetini elde eder mi?",
        "steps": [
          "Miri arazinin mülkiyetini belirle.",
          "Tımar gelirinin hizmete bağlı olduğunu hatırla.",
          "Özel mülkiyet kazanılmaz."
        ],
        "pitfall": "Tımarı özel toprak bağışı sanma."
      },
      {
        "title": "Askerî işlev",
        "text": "Tımar gelirleri atlı askerlerin yetiştirilmesi ve seferlere katılmaları için kaynak oluşturur. Böylece merkezî hazineden sürekli maaş ödemeden askerî güç desteklenir.",
        "rule": "Gelir ↔ askerî hizmet",
        "example": "Tımarın orduya katkısı nedir?",
        "steps": [
          "Vergi gelirinin tahsisini belirle.",
          "Bu gelirle sipahi ve yükümlü askerlerin desteklenmesini ilişkilendir."
        ],
        "pitfall": "Tımarlı sipahiyi kapıkulu askeriyle karıştırma."
      },
      {
        "title": "Üretim ve mali düzen",
        "text": "Tımar sistemi tarımsal üretim ve belirlenmiş vergilerin toplanmasıyla askerî düzeni ilişkilendirir. Reayanın toprağı işlemesi bu yapının ekonomik temelidir.",
        "rule": "Üretim → vergi → hizmet",
        "example": "Üretimin devamlılığı neden önemlidir?",
        "steps": [
          "Vergi gelirinin kaynağını düşün.",
          "Gelirin hizmet finansmanıyla bağlantısını kur."
        ],
        "pitfall": "Vergi toplama hakkını sınırsız tasarruf yetkisiyle eşitleme."
      }
    ]
  }
];
const sources045={"inequalities":["https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/matematiktemelduzey/11/unite1/files/basic-html/page104.html","https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/konu-pekistirme/tyt/matematik/files/basic-html/page84.html"],"ottomanTimar":["https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/defterim/10/tarih/files/basic-html/page131.html","https://ogmmateryal.eba.gov.tr/panel/panel/CozumluSoruOnizle.aspx?alistirmaId=50346"]};
for(const t of topics045){t.additionalSources=sources045[t.id].slice(1).map(u=>[u,'MEB · Ek kaynak']);t.sourceReview='topic-reference';officialTopicSources[t.id]=[[t.source,t.sourceLabel],...t.additionalSources];educationContent.topics.push(t);}
scope035[1][3].push('inequalities');scope035[3][3].push('ottomanTimar');
const rows045=[
  [
    "inequalities",
    "3x + 2 < 17 eşitsizliğinin çözümü nedir?",
    "x < 5",
    "x > 5",
    "x ≤ 5",
    "x ≥ 5",
    "x < 15",
    "2 çıkarıp 3'e bölünce x < 5."
  ],
  [
    "inequalities",
    "−2x + 7 ≥ 13 eşitsizliğinin çözümü nedir?",
    "x ≤ −3",
    "x ≥ −3",
    "x ≤ 3",
    "x ≥ 3",
    "x < −3",
    "−2 ile bölünce yön ters döner."
  ],
  [
    "inequalities",
    "−4 < 2x + 2 ≤ 10 çözüm kümesi hangisidir?",
    "−3 < x ≤ 4",
    "−2 < x ≤ 5",
    "−3 ≤ x < 4",
    "−6 < x ≤ 8",
    "−3 < x < 4",
    "Her taraftan 2 çıkar ve 2'ye böl."
  ],
  [
    "inequalities",
    "2x − 5 > 7 eşitsizliğini sağlayan en küçük tam sayı kaçtır?",
    "7",
    "6",
    "5",
    "8",
    "4",
    "2x > 12, x > 6; ilk tam sayı 7."
  ],
  [
    "inequalities",
    "5 − 3x < 14 için hangi eşitsizlik doğrudur?",
    "x > −3",
    "x < −3",
    "x > 3",
    "x < 3",
    "x ≥ −3",
    "−3x < 9; negatif bölen nedeniyle x > −3."
  ],
  [
    "inequalities",
    "4x + 1 ≤ 2x + 9 çözümü nedir?",
    "x ≤ 4",
    "x ≥ 4",
    "x < 4",
    "x ≤ 5",
    "x ≥ 5",
    "2x ≤ 8, x ≤ 4."
  ],
  [
    "inequalities",
    "−2(x − 3) > 8 eşitsizliğinin çözümü nedir?",
    "x < −1",
    "x > −1",
    "x ≤ −1",
    "x > 1",
    "x < 1",
    "−2x + 6 > 8, −2x > 2, x < −1."
  ],
  [
    "ottomanTimar",
    "Bir tımarlı sipahiye tahsis edilen gelir öncelikle hangi yükümlülükle bağlantılıdır?",
    "Askerî hizmet",
    "Elçilik",
    "Medrese öğretimi",
    "Kadı ataması",
    "Deniz ticareti",
    "Tımar gelirinin askerî hizmetle bağlantısı vardır."
  ],
  [
    "ottomanTimar",
    "Miri arazide mülkiyet ve işleme hakkı ayrımı için hangisi doğrudur?",
    "Mülkiyet devlette, işleme hakkı reayadadır.",
    "Mülkiyet sipahide, işleme hakkı padişahtadır.",
    "Her iki hak da sipahiye aittir.",
    "Mülkiyet kadıya aittir.",
    "Her iki hak da merkez ordusuna aittir.",
    "Miri arazinin mülkiyeti devletindir; reaya toprağı işler."
  ],
  [
    "ottomanTimar",
    "Tımar gelirlerinin orduya katkısı hangi mekanizmayla sağlanır?",
    "Gelir karşılığında atlı asker yetiştirilmesiyle",
    "Tüm köylülerin donanmaya alınmasıyla",
    "Tüm gelirlerin yabancı tüccara verilmesiyle",
    "Medreselerin kapatılmasıyla",
    "Toprağın kalıcı özel mülke dönüşmesiyle",
    "Tahsis edilen vergi geliri askerî hizmeti finanse eder."
  ],
  [
    "ottomanTimar",
    "Tarımsal üretimin aksaması tımar düzenini öncelikle hangi yoldan etkiler?",
    "Vergi gelirleri ve hizmet finansmanı üzerinden",
    "Saray mimarisi üzerinden",
    "Elçiliklerin protokolü üzerinden",
    "Deniz fenerlerinin sayısı üzerinden",
    "Medrese müfredatı üzerinden",
    "Tarımsal üretim tahsis edilmiş gelirlerin ekonomik temelidir."
  ],
  [
    "ottomanTimar",
    "Tımar gelirinin bir kişiye tahsisi tek başına hangi hakkı doğurmaz?",
    "Miri arazinin özel mülkiyeti",
    "Belirlenmiş geliri toplama",
    "Hizmet karşılığı gelir elde etme",
    "Askerî yükümlülüğü finanse etme",
    "Tahsis koşullarına uygun gelir kullanımı",
    "Vergi gelirinin tahsisi mülkiyet devri değildir."
  ],
  [
    "ottomanTimar",
    "Tımar sisteminin askerî ve ekonomik işlevleri birlikte düşünüldüğünde hangi çıkarım yapılabilir?",
    "Tarımsal gelir askerî organizasyonu destekler.",
    "Askerî düzen üretimden tamamen bağımsızdır.",
    "Tımar yalnızca deniz kuvvetleri içindir.",
    "Tımar tüm vergileri kaldırmıştır.",
    "Tımar yalnızca eğitim kurumudur.",
    "Sistem üretim ve vergiyi askerî hizmetle ilişkilendirir."
  ],
  [
    "ottomanTimar",
    "Toprağı işleyen reayanın faaliyeti sistemde hangi kaynakla en doğrudan ilişkilidir?",
    "Tarımsal vergi geliri",
    "Diplomatik temsil",
    "Denizcilik eğitimi",
    "Saray protokolü",
    "Medrese icazeti",
    "Üretim, tımar gelirlerinin kaynağını oluşturur."
  ]
];
const questions045=rows045.map((r,i)=>{const [topic,prompt,correct,...rest]=r,solution=rest.pop(),answer=(i*3+1)%5,options=[...rest];options.splice(answer,0,correct);return {id:'q045'+String(i+1).padStart(3,'0'),topic,prompt,options,answer,solution,difficulty:i%3===0?'Kolay':'Orta',hint:topic==='inequalities'?'Bölme işleminde işareti kontrol et.':'Mülkiyet, vergi ve hizmet ilişkisini düşün.',feedback:options.map((_,j)=>j===answer?'':solution),sourceRefs:sources045[topic],sourceStatus:topic==='inequalities'?'calculation-reviewed':'official-answer-reference'};});questionBank.push(...questions045);
validateOfficialTopicSources();

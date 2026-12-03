// Item-level review of previously pending exam answers.
const evidenceSources0730 = {
  fronts: ['https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/tcinkilaptarihiveataturkculuk/12/unite1/files/basic-html/page21.html', 'MEB · 12. sınıf İnkılap Tarihi · Kanal ve Çanakkale cepheleri'],
  resistance: ['https://ogmmateryal.eba.gov.tr/panel/upload/files/p5vzllnnduh.pdf#page=46', 'MEB · Tarih 12 yardımcı kaynak · Kuvayı Milliye'],
  protests: ['https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/3adim/tyt/tarih/tarih.pdf#page=119', 'MEB · 3 Adım TYT Tarih · Mütareke sonrası mitingler'],
  assembly: ['https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/turkkulturvemedeniyettarihi/sec/unite1/files/basic-html/page48.html', 'MEB · Türk Kültür ve Medeniyet Tarihi 11 · Cumhuriyet dönemi devlet teşkilatı'],
  army: ['https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/tcinkilaptarihiveataturkculuk/12/unite2/files/basic-html/page21.html', 'MEB · 12. sınıf İnkılap Tarihi · Düzenli ordunun kuruluşu'],
  circular: ['https://ogmmateryal.eba.gov.tr/panel/upload/kitap/omddjuzc1ox.pdf#page=37', 'MEB · Amasya Genelgesi · Genelgenin üçüncü maddesi'],
  literacy: ['https://ogmmateryal.eba.gov.tr/panel/upload/pdf/0k21zctmwhm.pdf#page=196', 'MEB · Türk Kültür ve Medeniyet Tarihi · Cumhuriyet döneminde eğitim, s. 196'],
  egypt: ['https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/konu-pekistirme/ayt/tarih/files/basic-html/page131.html', 'MEB · Dört Dörtlük AYT Tarih · Osmanlı ve Memlükler, s. 131'],
  tanzimat: ['https://ogmmateryal.eba.gov.tr/panel/upload/pdf/0k21zctmwhm.pdf#page=121', 'MEB · Türk Kültür ve Medeniyet Tarihi · Tanzimat ve Islahat fermanları, s. 121'],
  parliament: ['https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/turkkulturvemedeniyettarihi/sec/unite3/files/basic-html/page22.html', 'MEB · Türk Kültür ve Medeniyet Tarihi 11 · Meşrutiyet ve Kanun-i Esasi'],
  suez: ['https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/calisma_defteri/f6/12/cografya/cografya.pdf#page=3', 'MEB · 12. sınıf Coğrafya Çalışma Defteri · Süveyş Kanalı, s. 3'],
  relief: ['https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/cografya/9/ankara/unite1/bolum1234/files/basic-html/page58.html', 'MEB · Coğrafya 9 · Plato ve delta ovası, s. 58'],
  aspect: ['https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/cografya/9/ankara/unite1/bolum5/files/basic-html/page13.html', 'MEB · Coğrafya 9 · Bakı ve yükselti'],
  erosion: ['https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/cografya/10/unite4/files/basic-html/page22.html', 'MEB · Coğrafya 10 · Erozyon önlemleri, s. 251'],
  sectors: ['https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/cografya/10/unite2/files/basic-html/page53.html', 'MEB · Coğrafya 10 · Ekonomik faaliyet türleri'],
  solar: ['https://www.enerji.gov.tr/gunes-bilgimerkezi', 'Enerji ve Tabii Kaynaklar Bakanlığı · Fotovoltaik güneş hücreleri'],
  nato: ['https://www.mfa.gov.tr/turkiye-nato-60-yildir-birlikte.tr.mfa', 'Dışişleri Bakanlığı · Türkiye ve NATO, müşterek savunma'],
  karahan: ['https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/defterim/9/tarih/files/basic-html/page194.html', 'MEB · Defterim Tarih 9 · İlk Türk-İslam edebî eserleri, s. 194'],
  siyasetname: ['https://ogmmateryal.eba.gov.tr/panel/upload/pdf/wdbo0cludiq.pdf#page=200', 'MEB · Tarih 9 · Nizâmülmülk ve Siyasetnâme, s. 200'],
  preveze: ['https://ogmmateryal.eba.gov.tr/panel/upload/pdf/rw0hf3ajmga.pdf#page=158', 'MEB · Tarih 10 · Preveze Deniz Zaferi, s. 158']
};

const audited0730 = [
  ['full051079', 'Çanakkale Boğazı', 'fronts', 'MEB, İtilaf donanmasının Çanakkale Boğazı’nı geçme girişimini cephe anlatımında açıklar.'],
  ['full061079', 'Boğazların denetimi', 'fronts', 'İtilaf Devletleri, İstanbul ve Boğazların denetimi için Çanakkale Cephesi’ni açtı.'],
  ['full075101', 'Güneş ışınımı', 'solar', 'Bakanlığın fotovoltaik bölümüne göre güneş hücreleri gelen ışınımı elektrik enerjisine dönüştürür.'],
  ['full078079', 'Kanal Cephesi', 'fronts', 'MEB, Osmanlı kuvvetlerinin Süveyş’e yönelik harekâtını Kanal Cephesi başlığı altında açıklar.'],
  ['full078080', 'Kuvayı Milliye', 'resistance', 'MEB, işgallere tepki olarak yerel halkın gönüllü katılımıyla oluşan güçleri Kuvayı Milliye olarak adlandırır.'],
  ['full078082', 'Yönetim yetkisinin millet iradesine dayanması', 'assembly', '1921 Anayasası’nın millî egemenlik ilkesi, yönetim yetkisinin dayanağının millet iradesi olduğunu gösterir.'],
  ['full078083', 'TBMM', 'army', 'MEB, I. İnönü’nün düzenli ordu tarafından kazanıldığını ve ordunun kurulması için Meclis’in aldığı önlemleri açıklar.'],
  ['full078092', 'Bakı', 'aspect', 'Güneşe dönük yamaç daha çok ısınır. MEB, karın bu yamaçta daha erken erimesini bakıyla açıklar.'],
  ['full0713062', 'Türkçe ve İslam kültürü', 'karahan', 'MEB, Karahanlıların Türkçeyi resmî dil olarak kullanmasını ve bu dönemdeki Türk-İslam edebiyatını birlikte ele alır.'],
  ['full0713078', 'Hukuki ve idari yenileşme', 'tanzimat', 'MEB, 1839 Fermanı’nın güvenlik, yargı ve vergilendirme düzenlemelerini açıklar. Bu başlıklar hukuk ve idarenin yenilenmesini gösterir.'],
  ['full0713083', 'Millî egemenliğe dayalı yönetim', 'assembly', 'MEB, 23 Nisan 1920’de TBMM’nin açılmasını halk egemenliğinin kurumsallaşmasıyla ilişkilendirir.'],
  ['full0713086', 'Eğitim', 'literacy', 'MEB’in eğitim bölümünde Tevhid-i Tedrisat ile okulların eğitim idaresine bağlanarak öğretim birliğinin kurulduğu belirtilir.'],
  ['full0713090', 'Plato', 'relief', 'Çevresinden yüksek bir düzlüğün derin akarsu vadileriyle yarılması platonun ayırt edici özelliğidir.'],
  ['full0717063', 'Dil araştırmaları', 'karahan', 'MEB, Kaşgarlı Mahmud’un Dîvânu Lugâti’t-Türk adlı eserini Türkçeye ilişkin bir sözlük olarak tanımlar.'],
  ['full0717065', 'Siyasetname', 'siyasetname', 'MEB, Büyük Selçuklu veziri Nizâmülmülk’ün yönetim ve hükümdarlık üzerine görüşlerini Siyasetnâme adlı eserinden aktarır.'],
  ['full0717073', 'Yavuz Sultan Selim', 'egypt', 'Mercidabık 1516’da, Ridaniye 1517’de Yavuz Sultan Selim’in saltanatında gerçekleşti.'],
  ['full0717080', 'Farklı coğrafyalarda mücadele ettiğini', 'fronts', 'MEB, Kafkas harekâtını doğuda, Kanal Cephesi’ni Mısır ve Süveyş çevresinde ele alır. Bu iki konum farklı coğrafyalardaki mücadeleyi gösterir.'],
  ['full0717083', 'Yönetim anlayışının hukuki temele kavuşmasını', 'assembly', 'MEB’e göre 1921 Anayasası egemenliği millete dayandırır. Anayasaya yazılması bu yönetim anlayışına hukuki dayanak kazandırdı.'],
  ['full0717088', 'Yükselti', 'aspect', 'MEB’in sıcaklığın dağılışında yükseklik bölümüne göre diğer koşullar benzerken yükseldikçe sıcaklık genel olarak düşer.'],
  ['full0717091', 'Plato', 'relief', 'Akarsu vadilerinin parçaladığı yüksek düzlük, hayvancılık kullanımından bağımsız olarak plato biçimidir.'],
  ['full07231_063', 'Türk yazı kültürüne', 'karahan', 'MEB, Kutadgu Bilig ile Dîvânu Lugâti’t-Türk’ü dönemin Türk-İslam edebiyatının ilk yazılı ürünleri arasında gösterir.'],
  ['full07231_069', 'Yavuz Sultan Selim', 'egypt', 'MEB, Memlüklere karşı Mercidabık ve Ridaniye savaşlarını Yavuz Sultan Selim devrinde tarihler.'],
  ['full07231_077', 'Bireyin hukuki güvenliği', 'tanzimat', 'Ferman, tebaanın canı ve malı için güvence öngörür. Bu hükümler bireyin hukuki güvenliğine ilişkindir.'],
  ['full07231_080', 'Boğaz geçişini denetleyerek', 'fronts', 'İtilaf donanması İstanbul yolunu açmak için Çanakkale Boğazı’nı geçmeyi denedi. Osmanlı savunması bu geçişi önledi.'],
  ['full07231_081', 'İşgaller', 'resistance', 'MEB, yerel direnişin ortaya çıkışını Mondros sonrasındaki işgallere verilen tepkiyle açıklar.'],
  ['full07231_083', 'Temsile dayalı merkezî yönetim', 'assembly', 'Meclisin açılmasıyla halk egemenliği merkezî bir karar ve temsil organında kurumsallaştı.'],
  ['full07231_086', 'Okuryazarlığı yaygınlaştırma', 'literacy', 'Yeni harfler okuma yazmayı kolaylaştırmayı, Millet Mektepleri bu harflerin daha geniş bir nüfusa öğretilmesini amaçladı.'],
  ['full07231_095', 'Güneş ışığı', 'solar', 'Fotovoltaik hücre, güneşten gelen ışığı elektrik enerjisine dönüştürür.'],
  ['full07231_098', 'Delta', 'relief', 'MEB, akarsuyun taşıdığı alüvyonların deniz kıyısında birikmesiyle oluşan şekli delta ovası olarak açıklar.'],
  ['full07232_076', 'Hukuki eşitlik', 'tanzimat', 'MEB, Islahat hükümlerini farklı dinlere mensup Osmanlı tebaasının hakları ve eşit muamele hedefiyle ilişkilendirir.'],
  ['full07232_079', 'Akdeniz ve Kızıldeniz', 'suez', 'MEB, Süveyş Kanalı’nı Akdeniz ile Kızıldeniz arasında Mısır’da açılmış bir su yolu olarak tanımlar.'],
  ['full07232_080', 'Toplumsal ve siyasi', 'protests', 'MEB, işgallere karşı düzenlenen Fatih ve Sultanahmet mitinglerini örnek verir. Halkın kolektif protestosu toplumsal katılım ve siyasi tepki içerir.'],
  ['full07232_081', 'Ulusal iradeye dayanma', 'circular', 'Amasya Genelgesi’nin üçüncü maddesi bağımsızlığa ulaşma sorumluluğunu milletin kararlılığına ve kararına bağlar.'],
  ['full07232_082', 'Millî egemenlik', 'assembly', 'MEB, 1921 Anayasası’nın yönetim düzenini egemenliğin millete ait olması ilkesiyle açıklar.'],
  ['full07232_087', 'Ortak savunma', 'nato', 'Dışişleri Bakanlığı, Türkiye’nin NATO üyeliğini Vaşington Antlaşması’nın müşterek savunma hükmüyle ilişkilendirir.'],
  ['full07232_098', 'Plato', 'relief', 'MEB’in yer şekilleri tanımında vadilerce yarılmış yüksek düzlük plato olarak sınıflandırılır.'],
  ['full07232_099', 'Bakı', 'aspect', 'Güneşe göre yamaç yönü, ışınların gelişini ve ısınmayı değiştirir. Bu nedenle bakıya dönük yamaçta kar daha erken eriyebilir.'],
  ['full0727_065', 'Siyasetname', 'siyasetname', 'MEB, Selçuklu veziri Nizâmülmülk’ün hükümdarın nitelikleri ve yönetim üzerine görüşlerini Siyasetnâme’ye bağlar.'],
  ['full0727_073', 'Mercidabık ve Ridaniye', 'egypt', 'Mercidabık Suriye’de, Ridaniye Mısır’da Osmanlı hâkimiyetinin kurulmasıyla ilişkilidir.'],
  ['full0727_074', 'Preveze', 'preveze', 'MEB, Barbaros Hayreddin Paşa komutasındaki donanmanın 1538’deki zaferini Preveze olarak tarihler.'],
  ['full0727_077', 'Hukuki güvenceyi artırma', 'tanzimat', 'Can ve mal emniyetine ilişkin ferman hükümleri, bireylerin hukuken korunmasını güçlendirmeyi hedefledi.'],
  ['full0727_078', 'I. Meşrutiyet', 'parliament', 'MEB, 1876’da Kanun-i Esasi’nin ilanıyla meşruti yönetime geçildiğini ve Meclis-i Umumi’nin yasamadaki rolünü açıklar.'],
  ['full0727_080', 'İstanbul\'a denizden ulaşma', 'fronts', 'MEB, İstanbul’un denetimini İtilaf Devletlerinin hedefleri arasında sayar. Boğaz savunması aşılsaydı İstanbul’a denizden yaklaşmaları kolaylaşabilirdi.'],
  ['full0727_081', 'Millî direnişin örgütlenmesi', 'resistance', 'İşgallere karşı yerel halkın kurduğu Kuvayı Milliye birlikleri, MEB’e göre Millî Mücadele’nin örgütlenmesine katkı sağladı.'],
  ['full0727_083', 'Millî temsilin merkezleşmesi', 'assembly', 'TBMM’nin Ankara’da açılması ve yasama yetkisini kullanması, milletin siyasal temsilini bu merkezde topladı.'],
  ['full0727_086', 'Yeni yazıyla okuryazarlığı artırma', 'literacy', 'MEB, Millet Mekteplerinin yeni harfleri öğretmek ve halkın okuryazarlığını artırmak amacıyla açıldığını belirtir.'],
  ['full0727_089', 'Yükselti', 'aspect', 'MEB, yükselti arttıkça sıcaklığın genellikle düştüğünü açıklar. Bu etki yüksek iç bölgede dona elverişli koşulları artırabilir.'],
  ['full0727_090', 'Delta ovası', 'relief', 'Akarsuyun ağzında alüvyon birikirse kıyıda delta ovası gelişebilir.'],
  ['full0727_092', 'Birincil-ikincil-üçüncül', 'sectors', 'MEB’in sınıflamasında balıkçılık doğal kaynaktan elde etme, konserve yapımı işleme, market satışı ticarettir. Bunlar sırasıyla birincil, ikincil ve üçüncül faaliyetlerdir.'],
  ['full0727_098', 'Akarsularla yarılmış yüksek düzlük olması', 'relief', 'Yüksek bir düzlüğün akarsu vadileriyle parçalanması, platonun MEB’de verilen tanımının parçasıdır.'],
  ['full0727_100', 'Yüzey akışıyla toprak kaybını', 'erosion', 'MEB, eğime dik sürümü yüzey suyu akışını ve buna bağlı erozyonu azaltan bir önlem olarak verir.'],
  ['full0727_105', 'İmalat ve perakende', 'sectors', 'Unun ekmeğe dönüştürülmesi ikincil kapsamda imalat, üretilen ekmeğin dükkânda tüketiciye satılması üçüncül kapsamda perakendedir.']
];

for (const [id, expectedAnswer, source, note] of audited0730) {
  const question = examQ(id);
  const [url, label] = evidenceSources0730[source];
  if (!question || question.sourceStatus !== 'topic-reference' ||
      question.options[question.answer] !== expectedAnswer || !approvedEducationalSource(url)) {
    throw Error('V0.7.30 source audit ' + id);
  }

  question.sourceStatus = 'official-answer-reference';
  question.sourceEvidence = note;
  question.sourceRefs = [...new Set([url, ...question.sourceRefs])];

  const topicSources = officialTopicSources[question.topicId];
  if (!topicSources.some(reference => reference[0] === url)) topicSources.push([url, label]);
}

validateOfficialTopicSources();

// Item-level verification of previously pending official answer evidence.
const evidenceSources0731 = {
  "ilk": ["https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/tcinkilaptarihiveataturkculuk/12/unite3/files/basic-html/page5.html", "MEB · İnkılap Tarihi 12 · Cumhuriyetçilik ve halkçılık"],
  "ilk2": ["https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/tcinkilaptarihiveataturkculuk/12/unite3/files/basic-html/page6.html", "MEB · İnkılap Tarihi 12 · Devletçilik ve laiklik"],
  "ilk3": ["https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/tcinkilaptarihiveataturkculuk/12/unite3/files/basic-html/page7.html", "MEB · İnkılap Tarihi 12 · Laiklik"],
  "vakif": ["https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/kavram_calismalari/10/tarih/tek/files/basic-html/page267.html", "MEB · Tarih 10 · Vakıf ve faaliyet alanları"],
  "divan": ["https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/defterim/10/tarih/files/basic-html/page283.html", "MEB · Defterim Tarih 10 · Divan-ı Hümayun ve üyeleri"],
  "yazili": ["https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/defterim/9/tarih/files/basic-html/page120.html", "MEB · Defterim Tarih 9 · Orhun Yazıtlarından alıntılar"],
  "kut": ["https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/beceri_temelli/9/tarih/files/basic-html/page303.html", "MEB · Tarih 9 Beceri Temelli Etkinlik Kitabı · Kut"],
  "gazne": ["https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/tarih/9/unite6/files/basic-html/page9.html", "MEB · Tarih 9 · Gazneliler ve Hindistan"],
  "kanuni": ["https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/turkkulturvemedeniyettarihi/sec/unite1/files/basic-html/page40.html", "MEB · Türk Kültür ve Medeniyet Tarihi · Kanuni"],
  "mondros": ["https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/tcinkilaptarihiveataturkculuk/12/unite1/files/basic-html/page29.html", "MEB · İnkılap Tarihi 12 · Mondros Ateşkes Antlaşması"],
  "sinif": ["https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/defterim/10/tarih/files/basic-html/page174.html", "MEB · Defterim Tarih 10 · Yönetici zümreler"],
  "sefaret": ["https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/turkdiliveedebiyati/10/unite9/files/basic-html/page7.html", "MEB · Türk Dili ve Edebiyatı 10 · Sefaretname"],
  "karlofca": ["https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/tarih/11/unite1/files/basic-html/page16.html", "MEB · Tarih 11 · Karlofça sonrası Osmanlı diplomasisi"],
  "tanzimat": ["https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/calisma_defteri/f7/11/tarih/tarih.pdf#page=15", "MEB · Tarih 11 Çalışma Defteri · Tanzimat Fermanı"],
  "pasarofca": ["https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/tarih/11/unite2/files/basic-html/page29.html", "MEB · Tarih 11 · Lâle Devri yenilikleri"],
  "matbaa": ["https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/tarih/11/unite2/files/basic-html/page35.html", "MEB · Tarih 11 · İbrahim Müteferrika ve matbaa"],
  "kutadgu": ["https://ogmmateryal.eba.gov.tr/panel/upload/pdf/wdbo0cludiq.pdf#page=186", "MEB · Tarih 9 · Kutadgu Bilig"],
  "imar": ["https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/defterim/10/tarih/files/basic-html/page212.html", "MEB · Defterim Tarih 10 · İstanbul’un imarı ve iskânı"],
  "baskent": ["https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/defterim/10/tarih/files/basic-html/page210.html", "MEB · Defterim Tarih 10 · İstanbul’un Fethi’nin etkileri"],
  "timar": ["https://ogmmateryal.eba.gov.tr/panel/panel/CozumluSoruOnizle.aspx?alistirmaId=50346", "MEB · Tarih 10 · Tımar sistemi çözümlü soru"],
  "ordu": ["https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/tcinkilaptarihiveataturkculuk/12/unite2/files/basic-html/page24.html", "MEB · İnkılap Tarihi 12 · Millî Mücadele cepheleri"],
  "medeni": ["https://ogmmateryal.eba.gov.tr/panel/upload/pdf/wlsv5k54ndd.pdf#page=111", "MEB · İnkılap Tarihi 12 · Türk Medeni Kanunu"],
  "ham": ["https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/cografya/11/unite2/bolum2/files/basic-html/page68.html", "MEB · Coğrafya 11 · Sanayi tesislerinin kuruluş etkenleri"],
  "mera": ["https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/cografya/11/unite2/bolum2/files/basic-html/page49.html", "MEB · Coğrafya 11 · Mera ve ahır hayvancılığı"],
  "zengin": ["https://www.etimaden.gov.tr/maden-terimleri-sozlugu/z-harfi-ile-baslayanlar", "Eti Maden · Sözlük · Zenginleştirme"],
  "kusak": ["https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/cografya/10/unite1/bolum2/files/basic-html/page38.html", "MEB · Coğrafya 10 · Bitki örtüsü kuşakları"],
  "karasal": ["https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/cografya/9/ankara/unite1/bolum5/files/basic-html/page59.html", "MEB · Coğrafya 9 · Türkiye’de denizlerin iklime etkisi"],
  "yenilen": ["https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/defterim/9/fizik/files/basic-html/page152.html", "MEB · Defterim Fizik 9 · Yenilenebilir enerji kaynakları"],
  "restore": ["https://kvmgm.ktb.gov.tr/TR-44311/ilke-karari--karar-no-660--karar-tarihi-05111999.html", "Kültür ve Turizm Bakanlığı · 660 sayılı İlke Kararı"],
};

const audited0731 = [
  ["full051115", "Tarihsel özgünlüğün sürdürülmesine", "restore", "Restorasyon, yapının özgün niteliklerinin korunmasını gözetir. Özgün yapı malzemesi tarihsel yapım tekniğinin ve dokunun parçasıdır."],
  ["full075075", "Eğitim hizmetinin sürekli finansmanı", "vakif", "Vakıf bir malı belirli bir hizmete tahsis eder. Dükkân gelirinin öğrenci barınmasına ayrılması, eğitim hizmetine sürekli kaynak sağlar."],
  ["full078086", "Cumhuriyetçilik", "ilk", "Halk iradesini yönetimin temeline yerleştirmek, MEB ders kitabında cumhuriyetçilik ilkesiyle ilişkilendirilir."],
  ["full078102", "Zenginleştirme ve işleme", "zengin", "Eti Maden, ham cevherin işlemden geçirilerek kullanılabilir ya da pazarlanabilir ürün elde edilmesini zenginleştirme olarak tanımlar."],
  ["full0713087", "Halkçılık", "ilk", "Halkçılığın toplumsal boyutu eşitliği ve imtiyazlı sınıf ayrımının reddini içerir."],
  ["full0713101", "Zenginleştirme", "zengin", "Çıkarılan cevherdeki yararlı bileşenin oranını artırmak için cevher zenginleştirme işlemleri uygulanır."],
  ["full0717061", "Birincil tarihî kaynak", "yazili", "MEB, dönemin devlet anlayışını ilgili yazıtlardan aktarılan sözler üzerinden inceletir. Dönemden kalan yazıt bu nedenle birincil kaynaktır."],
  ["full0717064", "Kültürel etkileşim", "gazne", "Ders kitabı, Gazneli Mahmud’un seferlerinin Hindistan’da İslamiyet’in yayılmasına katkısını belirtir. Bu dinî aktarım, bölgeler arası kültürel etkileşimin bir örneğidir."],
  ["full0717070", "Merkezî yönetim", "divan", "Divan devlet meselelerini görüştüğü için toplantı ve karar kayıtları Osmanlı’nın merkezî yönetimini incelemeye elverişlidir."],
  ["full0717071", "Kalemiye", "sinif", "Ders kitabı devlet yazışmasını kalemiye sınıfının görev alanında gösterir. Kâtiplerin yazışma işi bu sınıfa girer."],
  ["full0717074", "Yavuz Sultan Selim", "kanuni", "MEB’in Kanuni bölümünde Yavuz Sultan Selim babası olarak ve Kanuni’nin tahta çıkışı 1520’de gösterilir. Kanuni tahta Yavuz’un ardından geçmiştir."],
  ["full0717081", "Silahlı çatışmayı durdurmaya yönelik olması", "mondros", "Mondros metninde terhis ve silahların denetim altına alınması gibi askerî hükümler öne çıkar. Bunlar çatışmayı durdurmaya yönelen ateşkesin niteliğini gösterir."],
  ["full0717087", "Laiklik", "ilk3", "MEB, laiklik kapsamında hukuk ve eğitim kurumlarının çağdaş esaslarla yeniden düzenlenmesini ele alır."],
  ["full0717094", "İklim ve bitki örtüsü", "kusak", "Ders kitabı, yer şekillerinin sıcaklık ve yağış üzerinden bitki topluluklarını etkilediğini açıklar. Yamaçların yağış farkı örtü sınırlarına yansıyabilir."],
  ["full0717103", "Ham maddeye yakınlık", "ham", "Çabuk bozulan ham maddelerde kaynağa yakınlık tesisin kurulacağı yeri belirleyebilir. Süt üreticisine yakınlık bu ölçüte uygundur."],
  ["full07231_061", "Yazılı belge", "yazili", "Orhun Yazıtları biçim olarak taş üzerine işlenmiş bir metindir. Bu nedenle sözlü aktarımdan farklı olarak yazılı belge niteliği taşır."],
  ["full07231_074", "Sosyal dayanışma", "vakif", "İmaret aracılığıyla yemek verilmesi, vakıf hizmetlerinin toplumun ihtiyaçlarını karşılamasına ve sosyal dayanışmaya örnektir."],
  ["full07231_075", "Tanzimat Fermanı", "karlofca", "Karlofça, 1718 Pasarofça’dan önceki dönemdir. Tanzimat Fermanı 1839’da ilan edildiğinden Karlofça imzalandığında henüz yaşanmamıştır.", ["tanzimat"]],
  ["full07231_076", "Dış dünyayı tanıma", "sefaret", "Sefaretnamelerde elçiler, görev yaptıkları ülkede gözlemledikleri kurumları ve uygulamaları aktarır. Bu raporların işlevi dış dünyayı tanımaya yardımcı olmaktır."],
  ["full07231_087", "Laiklik", "ilk2", "Laiklikte kamu yönetimi inanç ayrımına dayandırılmaz. Kamu hizmetinin din ayrımı yapılmadan verilmesi bu ilkenin uygulamasıdır."],
  ["full07231_094", "Mera hayvancılığı", "mera", "Mera hayvancılığında hayvanlar otlaklardan yararlanır. Geniş otlaklar bu üretim biçimini destekler."],
  ["full07231_097", "Ham maddeye yakınlık", "ham", "Ders kitabında ham maddenin kaynağı, tesisin yerini etkileyen başlıca faktörlerdendir. Taşıma pahalıysa kaynağa yakınlık maliyeti azaltabilir."],
  ["full07231_119", "Doğal süreçlerle yenilenebilme", "yenilen", "Yenilenebilir kaynaklar kullanıldıkça doğal biçimde yenilenebilen kaynaklardır. Bu sınıf, rezervi sonlu olan fosil yakıtlardan ayrılır."],
  ["full07232_061", "Kut", "kut", "Kut anlayışı, hükümdarlık yetkisinin ilahî kaynaklı olduğu kabulünü ifade eder."],
  ["full07232_062", "Siyasetname", "kutadgu", "Kutadgu Bilig, devletin ve yöneticinin nasıl hareket etmesi gerektiğine dair öğütleriyle siyasetname geleneğiyle ilişkilidir."],
  ["full07232_067", "Şehir yaşamını canlandırmak", "imar", "MEB, fethin ardından İstanbul için imar ve iskânla birlikte bilim, kültür ve sanat merkezi kurma amacından söz eder. Bu çalışmalar şehir yaşamını canlandırmaya yöneliktir."],
  ["full07232_071", "Devlet işlerini görüşme", "divan", "Divan-ı Hümayun yönetim, maliye ve yargıyla ilgili meselelerin merkezde görüşülmesinde görev yapmıştır."],
  ["full07232_074", "18.", "pasarofca", "Pasarofça’nın imzalandığı 1718, 18. yüzyıla girer. MEB bu antlaşmayı Lâle Devri’nin başlangıcı kabul eder."],
  ["full07232_075", "Basılı eser üretimi", "matbaa", "Matbaanın kurulması, eserlerin basılarak çoğaltılmasını sağladı. Bu değişiklik basılı eser üretimiyle ilgilidir."],
  ["full07232_083", "Ortak askerî komuta", "ordu", "MEB, Batı Cephesi’nde yerel Kuvayımilliye birliklerinin ardından düzenli ordunun mücadele ettiğini belirtir. Düzenli ordu birimleri ortak askerî komuta altında toplar."],
  ["full07232_085", "Aile ve özel hukuk", "medeni", "Türk Medeni Kanunu evlenme, boşanma ve miras gibi aile ve özel hukuk ilişkilerini düzenler."],
  ["full07232_086", "Devletçilik", "ilk2", "Devletçilik, özel girişimin karşılayamadığı alanlarda devletin iktisadî rol üstlenmesini öngörür."],
  ["full07232_089", "Karasallık artabilir", "karasal", "Denizlerden uzaklaşıldığında etkileri azalır. Dağların deniz etkisini sınırlandırdığı bir durumda iç kesimde daha karasal koşullar görülebilir."],
  ["full07232_101", "Dikey kuşaklaşma", "kusak", "Yükseltinin sıcaklık ve yağış üzerindeki etkileri bitki topluluklarının dağ yamacında farklı yükselti kuşakları oluşturmasına yol açabilir."],
  ["full07232_117", "Önleyici koruma", "restore", "660 sayılı karar bakımı yapının ömrünü sürdürmeye yönelik bir müdahale olarak ele alır. Hasar ilerlemeden periyodik bakım yapılması önleyici korumadır."],
  ["full0727_063", "Siyasi düşünce tarihi", "kutadgu", "Kutadgu Bilig’in yöneticiye verdiği öğütler devlet ve yönetim düşüncesiyle ilgilidir. Eser siyasal düşünce tarihini incelemede kullanılabilir."],
  ["full0727_068", "İstanbul", "baskent", "MEB, fetihle Anadolu ile Rumeli arasında bütünlüğün sağlandığını ve İstanbul’un yeni başkent yapıldığını belirtir."],
  ["full0727_069", "Asker yetiştirme ve vergi düzeni", "timar", "MEB, vergi toplama hakkının asker yetiştirme şartıyla tımarlı sipahiye bırakıldığını açıklar. Bu düzen asker yetiştirme ve vergi tahsilini birleştirmiştir."],
  ["full0727_070", "Defterdar", "divan", "Defterdarın Divan’daki görevi mali işlerden sorumlu olmaktır. Bu görev devletin mali hesaplarıyla doğrudan ilişkilidir."],
  ["full0727_071", "İlmiye", "sinif", "Kadı ve müderris, Osmanlı yönetici zümreleri arasında yargı ve eğitimle görevli ilmiye sınıfında yer alır."],
  ["full0727_072", "Vakıf", "vakif", "Bir malın ya da gelirlerinin sürekli hayır hizmetine tahsis edilmesi, vakıf kurumunun ayırt edici özelliğidir."],
  ["full0727_076", "Diplomatik ve kültürel gözlem", "sefaret", "Sefaretname bir elçinin diplomatik görevi sırasında gözlemlediği kurumları ve toplumsal uygulamaları aktarabilir. Bu nedenle diplomatik ve kültürel gözlem kaynağıdır."],
  ["full0727_087", "Laiklik", "ilk2", "Laiklik, kamu yönetiminin ve hukuk düzeninin belirli bir dinî inanca göre ayrım yapmamasının dayanağıdır."],
  ["full0727_097", "Ham maddeye yakınlık", "ham", "Çabuk bozulan ürünlerde fabrikayı ham madde kaynağına yakın kurmak, ürün tesise ulaşıncaya kadarki süreyi azaltır."],
  ["full0727_101", "Yükseklikle sıcaklığın değişmesi", "kusak", "Yükselti arttıkça sıcaklığın değişmesi, dağ yamaçlarında bitki kuşaklaşmasına yol açan nedenler arasındadır."],
  ["full0727_115", "Onarım sırasında özgün düzenin izlenebilmesi", "restore", "Rölöve ve belgeleme özgün yapısal düzenin izlenmesini sağlar. Taşların sökümden önce konumlarıyla numaralandırılması bu ilkenin uygulamasıdır."],
  ["full0727_117", "Özgün malzemeyi korumayı", "restore", "Müdahale öncesi belgeleme ve özgün nitelikleri gözetme, 660 sayılı kararın koruma esaslarıdır. Yalnız gerekli bölgeleri sağlamlaştırmak özgün malzemenin korunmasını destekler."],
];
for (const [id, expectedAnswer, key, explanation, additional = []] of audited0731) {
  const question = examQ(id);
  const refs = [key, ...additional].map(source => evidenceSources0731[source]);
  if (!question || question.sourceStatus !== 'topic-reference' ||
      question.options[question.answer] !== expectedAnswer || !refs.every(([url]) => approvedEducationalSource(url))) {
    throw Error('V0.7.31 source audit ' + id);
  }

  question.sourceStatus = 'official-answer-reference';
  question.sourceEvidence = explanation;
  question.sourceRefs = [...new Set([...refs.map(([url]) => url), ...question.sourceRefs])];
  const topicSources = officialTopicSources[question.topicId];
  for (const [url, label] of refs) {
    if (!topicSources.some(([reference]) => reference === url)) topicSources.push([url, label]);
  }
}
validateOfficialTopicSources();

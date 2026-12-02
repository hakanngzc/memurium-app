// Worked examples extend the existing topic and its flashcard deck together.
const lessons056 = [
  ['fractions','Kalanın kesri','İkinci işlem kalan miktara uygulanıyorsa önce kalanı bul.','Kalan miktar × ikinci oran','120 sayfanın dörtte biri, sonra kalanın üçte biri okunuyor. Kaç sayfa kalır?',['İlk gün 120 ÷ 4 = 30 sayfa okunur.','Kalan 90 sayfanın üçte biri 30 sayfadır.','Son durumda 90 − 30 = 60 sayfa kalır.'],'İkinci günün oranını 120 sayfaya uygulama.'],
  ['ratio','Oranı farktan bulma','İki çokluğun farkı verildiğinde oran birimleri arasındaki farkı kullan.','Bir pay = miktar farkı ÷ pay farkı','Kalem sayıları 3 ve 7 ile orantılı iki kutunun farkı 24 kalem. Küçük kutuda kaç kalem var?',['Pay farkı 7 − 3 = 4.','Bir pay 24 ÷ 4 = 6 kalem.','Küçük kutu 3 × 6 = 18 kalemdir.'],'Toplam miktar verilmediği için payları toplama.'],
  ['percent','İndirimden önceki fiyat','Etiket fiyatını ararken indirimli tutarın başlangıç fiyatının hangi kısmı olduğunu belirle.','İlk fiyat = son fiyat ÷ kalan oran','Yüzde 20 indirimden sonra 360 TL olan çantanın etiket fiyatı kaç TL idi?',['Fiyatın yüzde 80’i kalır.','0,80 × ilk fiyat = 360.','360 ÷ 0,80 = 450 TL.'],'360 TL üzerine yüzde 20 eklemek indirimi geri almaz.'],
  ['motion','Ortalama hızda zaman ağırlığı','Ortalama sürati bulurken her parçanın süresini hesaba kat.','Ortalama sürat = toplam yol ÷ toplam süre','60 km gidiş 30 km/sa, aynı yolu dönüş 60 km/sa. Ortalama sürat nedir?',['Gidiş 60 ÷ 30 = 2 saat.','Dönüş 60 ÷ 60 = 1 saat.','120 km ÷ 3 saat = 40 km/sa.'],'Süreler farklı olduğunda süratlerin aritmetik ortalamasını alma.'],
  ['work','Birlikte başlayıp ayrı bitirme','Her kişinin saatlik iş payını hesapla. Çalışan ekip değiştiğinde kalan işi yeni hızla böl.','Süre = kalan iş ÷ saatlik iş','Bir işi Ece 6, Ali 12 saatte bitiriyor. Birlikte 2 saat çalıştıktan sonra Ece ayrılırsa Ali kaç saat daha çalışır?',['Saatte 1/6 + 1/12 = 1/4 iş yapılır.','İki saatte işin yarısı biter.','Kalan 1/2 ÷ (1/12) = 6 saatte biter.'],'Son aşamada iki kişinin ortak hızını kullanma.'],
  ['mixture','Saf su ekleme','Karışıma su eklenince çözünen madde miktarı korunur. Yüzdenin paydası yeni toplam kütledir.','Kütlece yüzde = 100 × çözünen kütlesi ÷ toplam kütle','Kütlece yüzde 15 tuz içeren 200 g çözeltiye 50 g su ekleniyor. Yeni yüzde nedir?',['Başlangıçta 30 g tuz vardır.','Toplam kütle 250 g olur.','100 × 30 ÷ 250 = 12. Yeni çözelti yüzde 12 tuzludur.'],'Su eklenince tuzun gramı azalmaz.'],
  ['age','Yaş oranı zamanla değişir','Aynı süre iki kişinin yaşına da eklenir. Yaş farkı korunur, oran değişebilir.','Gelecek yaş = bugünkü yaş + geçen süre','Bugün 12 ve 30 yaşında olan iki kişinin yaşları kaç yıl sonra 1’e 2 oranında olur?',['Geçen süre x olsun.','2(12 + x) = 30 + x.','x = 6. Kontrol: 18 ve 36 yaş.'],'Sadece küçük kişinin yaşını artırma.'],
  ['absolutevalue','Uzaklıktan aralığa','Sayı doğrusunda merkeze uzaklığı bir üst sınırla karşılaştırırken merkezin iki yanını da düşün.','|x − a| ≤ r için a − r ≤ x ≤ a + r','Bir ölçüm 18’den en fazla 2,5 birim sapabiliyor. Hangi aralık kabul edilir?',['Alt sınır 18 − 2,5 = 15,5.','Üst sınır 18 + 2,5 = 20,5.','En fazla dendiği için iki sınır da aralığa dahildir.'],'Sınırdaki değeri açık aralıkla dışlama.']
];
for (const [id,title,text,rule,example,steps,pitfall] of lessons056) {
  educationContent.topics.find(t=>t.id===id).sections.push({title,text,rule,example,steps,pitfall});
}

const sources056 = [
["https://ogmmateryal.eba.gov.tr/panel/uygulama/BoslukDoldurma.aspx?alistirmaId=15998", "Akarsuyun taşıdığı ve biriktirdiği malzeme alüvyal toprağın ana malzemesidir.", [["full048092", "Alüvyal"], ["full051093", "Alüvyal"], ["full051091", "Delta ovası"]]],
["https://ogmmateryal.eba.gov.tr/panel/panel/EvetHayirOnizle.aspx?alistirmaId=47520", "Kireçli arazi üzerinde gelişen kırmızı Akdeniz toprağı terra rossa olarak adlandırılır.", [["full048093", "Terra rossa"]]],
["https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/cografya/9/ankara/unite1/bolum5/files/basic-html/page59.html", "Ege kıyılarında dağların kıyıya dik doğrultusu deniz etkisinin vadiler boyunca içerilere girmesini kolaylaştırır.", [["full045089", "Ege"], ["full051092", "Denizel havanın iç kesimlere ilerlemesini"]]],
["https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/cografya/9/ankara/unite1/bolum5/files/basic-html/page50.html", "Akdeniz iklimindeki yaz kuraklığı yazın sulama ihtiyacını artırır.", [["full051089", "Akdeniz"]]],
["https://ogmmateryal.eba.gov.tr/ogm-arge/yayin/153#page=71", "Tarım ve ham madde çıkarımı birincil, imalat ikincil, taşıma hizmeti üçüncül faaliyettir.", [["full045102", "İkincil"], ["full045103", "Üçüncül"], ["full048102", "Birincil"], ["full048103", "İkincil"], ["full051099", "Birincil ve ikincil"]]],
  ['https://orgm.meb.gov.tr/ekpssmebozel/content/magazines/pdf/tarih2.pdf#page=104','Çaldıran’da Osmanlı ordusunun karşısında Safevi ordusu vardı.',[['full045072','Safeviler'],['full048071','Safeviler']]],
  ['https://orgm.meb.gov.tr/meb_iys_dosyalar/2023_12/21151051_tarih1.pdf#page=155','Sivas Kongresi, bölgesel cemiyetleri tek bir millî örgütte topladı.',[['full045076','Sivas Kongresi'],['full048082','Millî örgütlenmede birlik']]],
  ['https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/cografya/9/ankara/unite1/bolum5/files/basic-html/page50.html','Akdeniz ikliminde yaz kuraklığı görülür. Maki bu koşullara uyum sağlayan çalılardan oluşur.',[['full045092','Akdeniz'],['full045096','Akdeniz'],['full048094','Maki'],['full051094','Maki']]],
  ['https://ogmmateryal.eba.gov.tr/panel/upload/files/emt5bfjmnta.pdf#page=23','Karadeniz kıyısındaki dağların uzanışı deniz etkisinin içerilere ulaşmasını güçleştirir. İç kesimde karasallık artar.',[['full045088','İklim farkını'],['full048088','Denizel iklimin içeriye yayılmasını']]]
];
for (const [url,evidence,items] of sources056) {
  for (const [id,answer] of items) {
    const q=examQuestions.find(q=>q.id===id);
    if(q.options[q.answer]!==answer || !approvedEducationalSource(url)) throw Error(id);
    Object.assign(q,{sourceEvidence:evidence,sourceStatus:'official-answer-reference',sourceRefs:[...new Set([url,...q.sourceRefs])]});
    const t=educationContent.topics.find(t=>t.id===q.topicId);
    for(const list of [t.additionalSources,officialTopicSources[t.id]]) {
      if(!list.some(ref=>ref[0]===url)) list.push([url,'MEB · Cevap dayanağı']);
    }
  }
}
validateOfficialTopicSources();
for (const id of ["ex04221", "ex04224", "full043034", "full043035", "full043036", "full043038", "full043039", "full043045", "full045033", "full045034", "full045035", "full045036", "full045037", "full045039", "full045040", "full045054", "full048032", "full048033", "full048034", "full048035", "full048036", "full048037", "full048042"]) {
  const q=examQuestions.find(q=>q.id===id);
  Object.assign(q,{difficulty:'Kolay',difficultyBasis:'editorial-estimate'});
}
for (const id of ["ex04222", "ex04223", "full043033", "full043037", "full043046", "full043050", "full043051", "full043057", "full045038", "full045049", "full045055", "full045057", "full048048", "full048050", "full048051"]) {
  const q=examQuestions.find(q=>q.id===id);
  Object.assign(q,{difficulty:'Orta',difficultyBasis:'editorial-estimate'});
}

// Restore the five item-level reviews already present in the V0.5.3 ledger.
for (const [id,key,url,sourceEvidence,sourceStatus] of [
  [
    "full043018",
    "Çarşamba",
    "https://ogmmateryal.eba.gov.tr/panel/panel/CozumluSoruOnizle.aspx?alistirmaId=8369",
    "Salı ve perşembe doludur.",
    "calculation-reviewed"
  ],
  [
    "full043019",
    "C ikinci sıradadır.",
    "https://ogmmateryal.eba.gov.tr/panel/panel/CozumluSoruOnizle.aspx?alistirmaId=8369",
    "C ve D ikinci ve dördüncü yerleri paylaşabilir.",
    "calculation-reviewed"
  ],
  [
    "full043107",
    "9",
    "https://www.anayasa.gov.tr/tr/mevzuat/anayasa/",
    "9. madde yargı yetkisini düzenler.",
    "official-answer-reference"
  ],
  [
    "full043108",
    "5",
    "https://www.anayasa.gov.tr/tr/mevzuat/anayasa/",
    "Anayasa m.77.",
    "official-answer-reference"
  ],
  [
    "full043110",
    "22",
    "https://www.anayasa.gov.tr/tr/mevzuat/anayasa/",
    "40−18=22; m.76 ve m.101.",
    "official-answer-reference"
  ]
]) {
  const q=examQuestions.find(q=>q.id===id);
  if(q.options[q.answer]!==key) throw Error(id);
  Object.assign(q,{sourceStatus,sourceEvidence,sourceRefs:[...new Set([url,...q.sourceRefs])]});
}

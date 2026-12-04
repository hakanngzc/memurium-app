// Independent, original short practice exams; never part of the ordinary question bank.
const examRows=[
['ex01','Matematik','Kesirler','Bir deponun 2/5’i doludur. Depo 150 litre alıyorsa boş kısmı kaç litredir?','90','30|60|75|100','150 × (1−2/5) = 90.'],
['ex02','Türkçe','Yazım','Bir davete başkalarıyla birlikte katılacağını söyleyen kişi hangi cümleyi doğru yazmıştır?','Ben de geliyorum.','Bende geliyorum.|Ben’de geliyorum.|Ben-de geliyorum.|Ben de-geliyorum.','Bağlaç olan de ayrı yazılır.'],
['ex03','Tarih','Millî Mücadele','Erzurum ve Sivas kongrelerinden sonra açılan Büyük Millet Meclisinin açılış yılı hangisidir?','1920','1918|1919|1921|1923','Meclis 23 Nisan 1920’de açıldı.'],
['ex04','Coğrafya','İklim','Denizden eşit uzaklıkta ve aynı enlemde iki merkezden biri daha yüksekse, diğer koşullar benzerken hangisi beklenir?','Yüksektekinin daha serin olması','İkisinin kesinlikle aynı sıcaklıkta olması|Yüksektekinin kesinlikle daha sıcak olması|Yükseltinin hiçbir etkisinin olmaması|Enlemlerinin değişmesi','Troposferde yükselti arttıkça sıcaklık genel olarak azalır.'],
['ex05','Vatandaşlık','Anayasal yetkiler','Yürütme yetkisi ve görevi Anayasanın 8. maddesinde hangi makama verilmiştir?','Cumhurbaşkanı','TBMM|Yargıtay|Danıştay|Anayasa Mahkemesi','8. madde yürütmeyi Cumhurbaşkanına verir.'],
['ex06','Matematik','Yüzde','240 TL tutarındaki ürüne önce %25 indirim uygulanırsa yeni fiyat kaç TL olur?','180','60|160|200|215','240 × 0,75 = 180.'],
['ex07','Türkçe','Noktalama','“Yanına üç eşya aldı__ çanta, kalem, defter.” Boşluğa hangi işaret gelir?','İki nokta','Nokta|Soru işareti|Ünlem|Kesme işareti','Ardından açıklayıcı sıralama geldiği için iki nokta kullanılır.'],
['ex08','Tarih','1921 Anayasası','1921 Teşkilat-ı Esasiye Kanunu hangi yönetim anlayışıyla ilişkilidir?','Meclis hükümeti','Mutlak monarşi|Meşruti monarşi|Başkanlık sistemi|Federal eyalet yönetimi','1921 metni Meclis merkezli hükümet yapısıyla ilişkilidir.'],
['ex09','Coğrafya','İklim','Kıyıdaki yıllık sıcaklık farkının iç bölgeye göre daha düşük olabilmesinin temel nedeni nedir?','Denizlerin ısıl etkisi','Dünyanın dönmemesi|Kıyıda enlemin sürekli değişmesi|Kıyıda yer çekiminin azalması|Güneşin yalnız kıyıya doğması','Denizler kara kadar hızlı ısınıp soğumaz.'],
['ex10','Vatandaşlık','Anayasal yetkiler','Anayasanın 9. maddesi yargı yetkisinin hangi nitelikte mahkemelerce kullanılmasını öngörür?','Bağımsız ve tarafsız','Yürütmeye bağlı|Yasama organına bağlı|Siyasi partiye bağlı|Özel şirkete bağlı','9. madde bağımsız ve tarafsız mahkemeleri öngörür.'],
['ex11','Matematik','Denklemler','3(x−2)=21 ise x kaçtır?','9','5|7|8|11','3x−6=21, 3x=27, x=9.'],
['ex12','Matematik','Oran','Bir karışımda suyun meyve suyuna oranı 3:2. Toplam 45 litre ise su kaç litredir?','27','15|18|30|36','45 × 3/5 = 27.'],
['ex13','Matematik','Tam sayılar','−15 + 4×(−3) − (−8) işleminin sonucu nedir?','−19','−35|−11|5|19','−15−12+8=−19.'],
['ex14','Matematik','Yüzde','Bir sayı %20 artırıldığında 96 oluyor. Başlangıçtaki sayı kaçtır?','80','72|76|84|115','1,2x=96, x=80.'],
['ex15','Matematik','Kesirler','Bir yolun 3/8’i yürünmüştür. Kalan yol 25 km ise yolun tamamı kaç km?','40','30|35|45|64','Kalan 5/8 =25 ise tamamı 25×8/5=40.']];
const examQuestions=examRows.map(([id,subject,topic,prompt,correct,wrong,solution],i)=>{const answer=(i*3+1)%5,options=wrong.split('|');options.splice(answer,0,correct);return{id,subject,topic,prompt,options,answer,solution}});
const exams=[{id:'mini01',title:'Genel mini deneme 01',type:'Mini',minutes:12,ids:examQuestions.slice(0,10).map(q=>q.id)},{id:'math01',title:'Matematik branş denemesi 01',type:'Branş',minutes:8,ids:examQuestions.slice(10).map(q=>q.id)}];
const examBy=id=>exams.find(x=>x.id===id);
const examQuestionIndex=new Map();
let indexedExamQuestions=0;
function examQ(id){
 // Content modules append questions; corrections edit their properties in place.
 while(indexedExamQuestions<examQuestions.length){
  const item=examQuestions[indexedExamQuestions++];
  if(!examQuestionIndex.has(item.id)) examQuestionIndex.set(item.id,item);
 }
 return examQuestionIndex.get(id);
}

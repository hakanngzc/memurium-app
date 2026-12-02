// V0.6.5: comparable full-exam trends, optical continuity, original maths practice.
const practice065=[
 ['ratio','Bir sergide yetişkin ve öğrenci bileti sayılarının oranı 7:5’tir. 36 öğrenci bileti daha satılınca sayılar eşit oluyor. Başlangıçta toplam kaç bilet satılmıştır?','216','180|192|204|252','2 pay 36 ise 1 pay 18; toplam 12×18=216.', 'Orta'],
 ['percent','Bir mağazada 840 TL olan ürüne önce %15 zam, sonra yeni fiyat üzerinden %20 indirim uygulanıyor. Son fiyat kaç TL?','772,8','756|784|798|806,4','840×1,15×0,8=772,8 TL.','Orta'],
 ['equations','Bir depoya her dakika 18 litre su giriyor ve aynı anda 5 litre su çıkıyor. Başlangıçta depoda 26 litre su varsa 156 litreye kaç dakikada ulaşır?','10','7|8|12|14','Net artış 13 L/dk; (156−26)/13=10.','Orta'],
 ['fractions','Bir fırın sabah ununun 2/7’sini, öğleden sonra kalanın 3/5’ini kullanıyor. Başlangıçta 140 kg un varsa gün sonunda kaç kg kalır?','40','28|35|48|60','140×5/7×2/5=40 kg.','Orta'],
 ['gcdlcm','İki kontrol cihazı sırasıyla 18 ve 28 dakikada bir uyarı veriyor. Aynı anda uyarı verdikten kaç dakika sonra ilk kez yeniden birlikte uyarı verirler?','252','126|168|224|504','EKOK(18,28)=2²×3²×7=252.','Orta'],
 ['mixture','200 gram %30 şekerli çözeltiye 100 gram %12 şekerli çözelti ekleniyor. Karışımın şeker yüzdesi kaçtır?','24','18|20|21|26','Şeker 60+12=72 g; 72/300×100=24.','Orta'],
 ['work','Bir musluk boş havuzu 8 saatte, başka bir musluk 12 saatte dolduruyor. İkisi birlikte 3 saat çalışırsa havuzun hangi kesri dolar?','5/8','1/2|3/8|2/3|3/4','3×(1/8+1/12)=15/24=5/8.','Orta'],
 ['motion','Bir bisikletli 36 km’lik yolun ilk 12 km’sini 12 km/sa, kalanını 16 km/sa hızla gidiyor. Toplam süre kaç dakikadır?','150','120|135|165|180','12/12+24/16=2,5 saat=150 dk.','Orta'],
 ['geometryarea','Dikdörtgen bir bahçenin çevresi 70 m, uzun kenarı kısa kenarından 9 m fazladır. Bahçenin alanı kaç metrekaredir?','286','260|270|294|308','Kenar toplamı 35; kısa 13, uzun 22; alan 286.','Orta'],
 ['probability051','Bir torbada 5 kırmızı, 7 mavi ve 4 yeşil taş vardır. Rastgele çekilen bir taşın mavi olmama olasılığı kaçtır?','9/16','5/16|7/16|1/2|11/16','Mavi olmayan 5+4=9; toplam 16.','Kolay'],
 ['statistics051','Beş ölçümün ortalaması 24’tür. Bunlardan 16 olan ölçüm çıkarılırsa kalan dört ölçümün ortalaması kaç olur?','26','22|24|25|28','Toplam 120; kalan 104; 104/4=26.','Orta'],
 ['sets','Bir kursun 45 öğrencisinden 28’i İngilizce, 19’u Almanca çalışıyor. 7 kişi iki dili de çalışmıyorsa iki dili birden çalışan kaç kişi vardır?','9','2|5|7|12','Birleşim 38; kesişim 28+19−38=9.','Orta']
];
const newIds065=[];
for(const [i,[topic,prompt,correct,wrong,solution,difficulty]] of practice065.entries()){
 const id='v065p'+String(i+1).padStart(3,'0'),answer=(i*2+1)%5,options=wrong.split('|');options.splice(answer,0,correct);
 if(!topicBy(topic)||options.length!==5||new Set(options).size!==5||questionBank.some(q=>q.id===id))throw Error(id);
 questionBank.push({id,topic,prompt,options,answer,solution,difficulty,difficultyBasis:'editorial-estimate',hint:'Verilenleri yazıp işlemin hangi bütüne uygulandığını belirle.',feedback:options.map((_,j)=>j===answer?'':solution),sourceRefs:officialTopicSources[topic].map(x=>x[0]),sourceStatus:'calculation-reviewed',sourceEvidence:solution});newIds065.push(id);
}
const lessons065=[
 ['ratio','Eşitlenen iki miktar','Oranların farkı, miktarlar eşitlenirken eklenen veya çıkarılan miktarı belirler.','Bir pay = fark / oran farkı','9:4 oranındaki iki miktarın farkı 45 ise toplam kaçtır?',['5 pay 45, 1 pay 9.','13×9=117.'],'Oran farkı ile toplamını karıştırma.'],
 ['percent','Zam ve indirim sırası','Ardışık yüzde değişimlerinde ikinci yüzde yeni değer üzerindendir.','Son = ilk × (1+a) × (1−b)','500 TL önce %30 artıp sonra %10 azalırsa?',['500×1,30=650.','650×0,90=585.'],'Yüzdeleri doğrudan çıkarma.'],
 ['work','Birlikte çalışma hızı','Her işçinin birim sürede yaptığı iş oranlarını topla.','r=1/a+1/b','Bir işi 6 ve 9 saatte yapan iki kişi 2 saatte ne kadarını tamamlar?',['Hız 1/6+1/9=5/18.','2×5/18=5/9.'],'Sürelerin ortalamasını alma.'],
 ['motion','Farklı hızlarla gidilen yol','Her yol parçasının süresini ayrı hesapla ve topla.','t=d₁/v₁+d₂/v₂','20 km 10 km/sa, 30 km 15 km/sa hızla gidilirse?',['İlk bölüm 2 saat.','İkinci bölüm 2 saat; toplam 4.'],'Hızların aritmetik ortalamasını kullanma.'],
 ['statistics051','Bir ölçümü çıkarınca ortalama','Önce toplam değeri bul; ölçümü çıkarıp yeni eleman sayısına böl.','Yeni ortalama=(n×ortalama−x)/(n−1)','6 ölçümün ortalaması 15; 10 çıkarılırsa?',['Toplam 90, kalan 80.','80/5=16.'],'Eski eleman sayısına bölme.'],
 ['sets','İki kümenin kesişimi','Toplam kişi sayısından ikisine de katılmayanları çıkar; birleşimi bul.','A∩B=A+B−(A∪B)','40 kişinin 23’ü A, 18’i B; 6’sı hiçbirinde değil. İkisinde de kaç kişi?',['Birleşim 40−6=34.','Kesişim 23+18−34=7.'],'İki kez sayılanları çıkar.']
];
for(const [id,title,text,rule,example,steps,pitfall] of lessons065)topicBy(id).sections.push({title,text,rule,example,steps,pitfall});
function fullTrend065(history=examHistory()){
 const rows=history.filter(r=>{const e=examBy(r.exam);return e?.type==='Tam'&&e.ids.length===120&&r.answers?.length===120;}).sort((a,b)=>a.ended-b.ended).slice(-5).map(r=>({r,net:examStats(r).net,sections:examSectionStats(examBy(r.exam),r.answers)}));
 return {rows,delta:rows.length>1?rows.at(-1).net-rows[0].net:null,sectionDelta:rows.length>1?rows.at(-1).sections.map((x,i)=>({name:x.name,net:x.net-rows[0].sections[i].net})):[]};
}
function fullTrendMarkup065(history=examHistory()){
 const t=fullTrend065(history),sign=n=>(n>0?'+':'')+examNet(n);
 if(!t.rows.length)return '<details class="card trend065"><summary>Tam deneme gelişimim</summary><p>İlk tam denemeni bitirdiğinde burada netlerin görünecek.</p></details>';
 return '<details class="card trend065"><summary>Tam deneme gelişimim · '+t.rows.length+' sonuç</summary><p class="muted">Son beş tam deneme oturumu, aynı 120 soru ölçeğinde. Tekrar çözülen denemeler dahil; zorluklar eşitlenmemiştir.</p><div class="trend-grid065">'+t.rows.map(({r,net})=>'<div class="trend-row065"><span>'+esc(examBy(r.exam).title)+'<small>'+new Date(r.ended).toLocaleDateString('tr-TR')+'</small></span><b>'+examNet(net)+' / 120</b><div class="trend-track065" aria-hidden="true"><i style="width:'+Math.abs(net)/(net<0?30:120)*50+'%;'+(net<0?'right:50%;background:#b85a50':'left:50%;background:#159b8b')+'"></i></div></div>').join('')+'</div>'+(t.delta===null?'<p>Değişimi görmek için bir tam deneme daha bitir.</p>':'<p><b>Net değişimi: '+sign(t.delta)+'</b></p><div class="trend-sections065">'+t.sectionDelta.map(x=>'<div><small>'+esc(x.name)+'</small><strong>'+sign(x.net)+'</strong></div>').join('')+'</div>')+'<p class="muted">Bu karşılaştırma resmî KPSS puanı değildir.</p></details>';
}
const baseLobby065=examLobby;examLobby=function(){const html=baseLobby065();return html.replace('<details class="card exam-history064">',()=>fullTrendMarkup065()+ '<details class="card exam-history064">')};
// Preserve optical disclosure when the same active exam re-renders.
let opticalSession065='';
const baseRenderExam065=renderExam;
renderExam=function(){
 const z=activeExam(),key=z?[z.level,z.exam,z.started].join('|'):'',previous=app.querySelector('.exam-optical-shell064'),keep=key&&key===opticalSession065&&previous?.open===true;
 baseRenderExam065();opticalSession065=key;
 const current=app.querySelector('.exam-optical-shell064');if(current&&keep)current.open=true;
};
const basePack065=packBackup057;packBackup057=function(){return {...basePack065(),appVersion:'0.6.5'}};

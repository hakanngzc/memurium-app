// V0.6.7: optional recovery of unanswered exam questions and paginated repetition.
const practice067=[
 ['ratio','Bir haritada 3,5 cm uzunluğundaki yol gerçekte 14 km ise aynı ölçekli haritada 9 cm ile gösterilen yol kaç kilometredir?','36','24|28|32|40','Her santimetre 4 km; 9×4=36 km.','Orta'],
 ['percent','Bir sınavda 160 adayın %35’i ilk oturumu geçti. Geçenlerin %25’i ikinci oturumu da geçerse iki oturumu geçen kaç aday vardır?','14','12|16|20|24','160×0,35×0,25=14.','Orta'],
 ['fractions','Bir kütüphanede kitapların 3/8’i roman, 1/5’i tarih kitabıdır. Diğer türlerin tüm kitaplara oranı nedir?','17/40','13/40|19/40|21/40|23/40','1−15/40−8/40=17/40.','Orta'],
 ['equations','Bir kargo tarifesinde sabit 42 TL ücrete kilogram başına 11 TL ekleniyor. Ödeme 141 TL olduğuna göre yük kaç kilogramdır?','9','6|7|8|11','(141−42)/11=9.','Kolay'],
 ['inequalities','Bir depoda en fazla 310 kg yük taşınabilir. Araçtaki 76 kg sabit yük dışında 18 kg ağırlığında eş paketler bulunacak. En çok kaç paket yüklenebilir?','13','11|12|14|15','18n≤234; n≤13.','Orta'],
 ['mixture','80 gram tuz bulunan 500 gram çözeltinin yalnız suyunun 100 gramı buharlaşıyor. Yeni tuz oranı yüzde kaçtır?','20','12|16|18|25','Tuz 80 g; yeni kütle 400 g; 80/400×100=20.','Orta'],
 ['age','Bir babanın yaşı kızının yaşının 5 katıdır. 12 yıl sonra babanın yaşı kızının yaşının 3 katı olacaktır. Kız bugün kaç yaşındadır?','12','6|8|10|15','5x+12=3(x+12); 2x=24.','Orta'],
 ['work','Bir makine saatte 36, diğeri saatte 24 parça üretiyor. İkinci makine bir saat geç başlıyor. İlk makine başladıktan 4 saat sonra toplam kaç parça üretilir?','216','180|192|204|240','4×36+3×24=216.','Orta'],
 ['motion','Bir koşucu 400 metrelik pistte 75 saniyede, diğeri 100 saniyede bir tur atıyor. Aynı anda aynı noktadan çıkarlarsa ilk kez kaç saniye sonra ikisi de başlangıç noktasına gelir?','300','150|200|250|400','EKOK(75,100)=300 saniye.','Orta'],
 ['geometryarea','Bir paralelkenarın tabanı 18 cm ve o tabana ait yüksekliği 11 cm’dir. Tabanı sabit kalıp yüksekliği 4 cm azalırsa alan kaç cm² azalır?','72','44|54|66|88','Alan farkı 18×4=72.','Kolay'],
 ['circle','Yarıçapı 10 cm olan bir çemberin 72° merkez açısına karşılık gelen yayının uzunluğu kaç π cm’dir?','4','2|3|5|8','2×10×72/360=4.','Orta'],
 ['pythagoras','Yerden 9 metre yüksekteki bir pencereye uzanan merdivenin alt ucu duvardan 12 metre uzaktadır. Merdiven kaç metredir?','15','13|14|16|21','√(9²+12²)=15.','Kolay'],
 ['probability051','Bir kutuda 4 sarı ve 6 mor kart vardır. Geri koymadan iki kart seçiliyor. İlk kartın sarı, ikincinin mor olma olasılığı nedir?','4/15','2/15|1/5|3/10|2/5','4/10×6/9=24/90=4/15.','Orta'],
 ['statistics051','Sıralanmış 5, 8, 11, 17, 21, 26 veri kümesine 32 ekleniyor. Yeni ortanca kaçtır?','17','11|14|18|21','Yedi elemanın ortancası dördüncü değer 17.','Kolay'],
 ['sets','Bir seminerde 36 kişi çay, 27 kişi kahve içiyor. 14 kişi ikisini de içtiğine göre en az birini içen kaç kişi vardır?','49','35|41|50|63','Birleşim 36+27−14=49.','Kolay'],
 ['counting051','Bir kafede 4 çorba, 5 ana yemek ve 3 tatlı seçeneği vardır. Bir çorba ve bir ana yemek seçilecek; tatlı almak isteğe bağlı ve en fazla bir tane. Kaç farklı menü vardır?','80','20|40|60|75','Tatlı için 3 seçim veya almama: 4×5×4=80.','Orta']
];
const newIds067=[];
for(const [i,[topic,prompt,correct,wrong,solution,difficulty]] of practice067.entries()){
 const id='v067p'+String(i+1).padStart(3,'0'),answer=(i*3+2)%5,options=wrong.split('|');options.splice(answer,0,correct);
 if(!topicBy(topic)||options.length!==5||new Set(options).size!==5||questionBank.some(q=>q.id===id))throw Error(id);
 questionBank.push({id,topic,prompt,options,answer,solution,difficulty,difficultyBasis:'editorial-estimate',hint:'Bilinmeyeni ve verilen ölçü birimlerini belirle.',feedback:options.map((_,j)=>j===answer?'':solution),sourceRefs:officialTopicSources[topic].map(x=>x[0]),sourceStatus:'calculation-reviewed',sourceEvidence:solution});newIds067.push(id);
}
const lessons067=[
 ['inequalities','Tam sayı kapasitesi','Bir sınırı aşmayan eş nesne sayısı için bölümün aşağı yuvarlanması gerekir.','n≤(kapasite−sabit yük)/birim yük','95 kg sınır, 12 kg sabit yük ve 9 kg paket: en çok kaç paket?',['Kalan kapasite 83 kg.','83/9=9,22…; 9 paket sığar.'],'Yukarı yuvarlamak kapasiteyi aşabilir.'],
 ['mixture','Buharlaşmada korunan madde','Saf su uzaklaşırsa çözünen maddenin kütlesi sabit kalır; toplam kütle azalır.','Yeni oran=çözünen/(ilk kütle−su)','300 g %10 tuzlu çözeltiden 50 g su uçarsa?',['Tuz kütlesi 30 g.','30/250×100=%12.'],'Tuzun da buharlaştığını varsayma.'],
 ['age','Yaş farkı değişmez','Aynı süre iki kişinin yaşına eklendiğinde aradaki fark sabit, oran değişir.','A+t=k(B+t)','Bugün 24 ve 8 yaşındaki iki kişinin yaş oranı ne zaman 2 olur?',['24+t=2(8+t).','t=8 yıl.'],'Yalnızca bir kişinin yaşına süre ekleme.'],
 ['circle','Merkez açı ile yay oranı','Tam tur 360° olduğundan merkez açının çevreye oranı yay uzunluğunu verir.','L=2πr×α/360','r=15, α=48° ise yay uzunluğu?',['Çevre 30π.','30π×48/360=4π.'],'Açıyı doğrudan uzunluğa ekleme.'],
 ['probability051','Sıralı ve geri koymasız seçim','İlk seçimden sonra toplam nesne sayısı bir azalır; istenen ikinci türün adedini yeniden değerlendir.','P(A sonra B)=P(A)×P(B|A)','3 kırmızı, 5 beyaz bilye; önce kırmızı sonra beyaz?',['İlk seçim 3/8.','İkinci seçim 5/7; çarpım 15/56.'],'İkinci paydada ilk toplamı kullanma.'],
 ['counting051','İsteğe bağlı seçim','Bir seçenek zorunlu değilse hiçbirini seçmeme durumu da bir seçenektir.','Toplam=a×b×(c+1)','2 içecek, 4 sandviç, isteğe bağlı 3 sos; en fazla bir sos: kaç seçim?',['Sos için 4 durum vardır.','2×4×4=32.'],'Sossuz seçimi unutma.']
];
for(const [id,title,text,rule,example,steps,pitfall] of lessons067)topicBy(id).sections.push({title,text,rule,example,steps,pitfall});
function blankCandidates067(r){
 if(!s.done||!r||r.level!==s.level||!examHistory().includes(r))return [];
 const known=new Set(s.reviews.filter(x=>x.level===s.level).map(x=>x.id));
 return examBy(r.exam).ids.filter((id,i)=>r.answers[i]===null&&!known.has(id)&&!!examQ(id));
}
function queueBlanks067(r,day=dayKey()){
 if(!s.done||!r||r.level!==s.level||!examHistory().includes(r))return -1;
 reviewSync();const ids=blankCandidates067(r);if(!ids.length)return 0;
 const before=s.reviews;s.reviews=[...before,...ids.map(id=>({level:s.level,id,stage:0,attempts:0,due:day,failure:r.ended,last:null}))];
 if(!save()){s.reviews=before;return -1;}return ids.length;
}
function recoveryMarkup067(r,message=''){
 if(!r||r.level!==s.level||!examHistory().includes(r))return '';
 const n=blankCandidates067(r),blank=r.answers.filter(x=>x===null).length;
 return '<section class="card recovery067"><h2>Eksikleri pekiştir</h2><p>'+blank+' boş soru · '+n.length+' henüz tekrar defterinde değil</p><small>Boşları isteğe bağlı ekleyebilirsin. Deneme netin ve ilk cevap istatistiğin değişmez. Eski tekrar planların korunur.</small>'+(n.length?eduBtn('Boş soruları tekrar defterine ekle','queueBlanks067','','wide primary'):'')+eduBtn('Tekrar defterini aç','reviewView','','wide plain')+(message?'<p role="status">'+esc(message)+'</p>':'')+'</section>';
}
const baseResult067=renderExamResult059;
renderExamResult059=function(r,filter='needs',message=''){
 baseResult067(r,filter);if(!r)return;
 const extra=recoveryMarkup067(r,message),marker='<section class="card"><h2>Soru inceleme</h2>';
 if(extra&&app.innerHTML.includes(marker))app.innerHTML=app.innerHTML.replace(marker,()=>extra+marker);
};
renderExamResult=renderExamResult059;
let reviewStatus067='ready',reviewPage067=1;
const REVIEW_PAGE067=12;
function reviewPageRows067(rows,subject=reviewFilter,status=reviewStatus067,page=reviewPage067){
 const filtered=rows.filter(x=>(subject==='all'||reviewSubject(x.question)===subject)&&(status==='all'||(status==='ready'?x.ready:!x.ready)));
 const pages=Math.max(1,Math.ceil(filtered.length/REVIEW_PAGE067)),safe=Math.max(1,Math.min(pages,Number.isInteger(page)?page:1));
 return {total:filtered.length,pages,page:safe,rows:filtered.slice((safe-1)*REVIEW_PAGE067,safe*REVIEW_PAGE067)};
}
reviewView=function(){
 leaveEducation();reviewSession=null;const rows=reviewRows(),subjectRows=rows.filter(x=>reviewFilter==='all'||reviewSubject(x.question)===reviewFilter),ready=subjectRows.filter(x=>x.ready).length,p=reviewPageRows067(rows);reviewPage067=p.page;
 set(eduBtn('‹ Soru çöz','quizLobby','','plain')+'<div class="edu-head"><small>TEKRAR ALANI</small><h1>Tekrar defterim</h1><p>Yanlışlarını ve eklediğin boş deneme sorularını düzenli aralıklarla tekrar et.</p></div><div class="hero review-summary"><h2>'+ready+' tekrar hazır</h2><p>'+subjectRows.length+' kayıtlı soru · '+(subjectRows.length-ready)+' planlanan tekrar</p>'+(ready?eduBtn('Hazır tekrarları çöz (en çok 20)','reviewStart','','wide primary'):'<small>Şu anda hazır tekrar yok.</small>')+'</div><label for="reviewSubject">Ders</label><select id="reviewSubject">'+[['all','Tüm dersler'],...subjects.map(x=>[x,x])].map(([v,t])=>'<option value="'+esc(v)+'" '+(v===reviewFilter?'selected':'')+'>'+esc(t)+'</option>').join('')+'</select><div class="review-tabs067" role="group" aria-label="Tekrar durumu">'+[['ready','Hazır'],['future','Planlanan'],['all','Tümü']].map(([v,t])=>'<button data-a="reviewStatus067" data-v="'+v+'" aria-pressed="'+(reviewStatus067===v)+'">'+t+'</button>').join('')+'</div><p role="status">'+p.total+' soru · Sayfa '+p.page+'/'+p.pages+'</p>'+ (p.rows.length?p.rows.map(x=>'<article class="card review-entry"><small>'+esc(reviewSubject(x.question))+' · '+(x.ready?'Bugün hazır':esc(x.due))+'</small><h2>'+esc(x.question.prompt)+'</h2><div class="track"><i style="width:'+x.stage*20+'%"></i></div><small>'+x.stage+'/5 tekrar seviyesi · '+x.attempts+' tekrar denemesi</small>'+(x.ready?eduBtn('Tekrar çöz','reviewOne',x.id,'wide'):'')+'</article>').join(''):'<div class="card"><h2>Bu filtrede soru yok.</h2><p>Yanlış cevaplar otomatik, boş deneme soruları isteğe bağlı eklenir.</p></div>')+(p.pages>1?'<div class="review-tabs067">'+(p.page>1?eduBtn('Önceki','reviewPage067',String(p.page-1)):'<button disabled>Önceki</button>')+(p.page<p.pages?eduBtn('Sonraki','reviewPage067',String(p.page+1)):'<button disabled>Sonraki</button>')+'</div>':'')+eduBtn('İnteraktif soru tekrarları','ixLobby')+err+nav());
};
function recoveryAction067(a,v){
 if(a==='queueBlanks067'){const r=result059,filter=filter059,n=queueBlanks067(r);renderExamResult059(r,filter,n<0?'Kayıt başarısız veya sonuç bu profile ait değil.':n===0?'Yeni boş soru yok.':n+' boş soru tekrar planına eklendi.');return true;}
 if(a==='reviewStatus067'){if(['ready','future','all'].includes(v)){reviewStatus067=v;reviewPage067=1;reviewView();}return true;}
 if(a==='reviewPage067'){const n=Number(v);if(Number.isInteger(n)&&n>0){reviewPage067=n;reviewView();}return true;}
 if(a==='reviewView'){reviewFilter='all';reviewStatus067='ready';reviewPage067=1;reviewView();return true;}
 return false;
}
const basePack067=packBackup057;packBackup057=function(){return {...basePack067(),appVersion:'0.6.7'}};

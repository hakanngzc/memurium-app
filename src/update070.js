// V0.7.0 — local daily learning route; estimates are not official score predictions.
const practice070=[
 ['paragraph','Bir kütüphanede okurların masalara bıraktığı kitaplar her akşam aynı rafa konuyordu. Görevli, kitapları okuma salonuna göre ayrı sepetlere topladığında raflara yerleştirme süresinin kısaldığını fark etti.','Bu parçada hangi sonuç vurgulanmaktadır?','İşin başında yapılan gruplandırma sonraki işlemleri kolaylaştırabilir.','Kitaplar raflara hiç yerleştirilmemelidir.|Okuma salonlarının sayısı azaltılmalıdır.|Okurların kitap seçmesi engellenmelidir.|Her kitap aynı rafta tutulmalıdır.','Sepetlerle önceden sınıflandırmak yerleştirme süresini kısaltmıştır.'],
 ['paragraph','Bir bahçıvan, solan bitkileri daha sık sulamak yerine toprağın nemini ölçtü. Bazı saksılarda suyun biriktiğini görünce drenaj deliklerini açtı ve sulama sıklığını azalttı.','Bahçıvanın yaklaşımı hangi düşünceyi destekler?','Belirtiye değil, sorunun nedenine göre çözüm geliştirmek gerekir.','Bitkiler her gün mutlaka sulanmalıdır.|Nem ölçümü her durumda gereksizdir.|Bütün bitkiler aynı miktarda su ister.|Saksıların değiştirilmesi tek çözümdür.','Bahçıvan önce nedeni araştırıp suyun birikmesini önlemiştir.'],
 ['paragraph','Bir çevirmen, anlamı bilinmeyen bir terimin yerine tahminde bulunmak istemedi. Terimin geçtiği başka metinleri inceledi ve kullanım biçimlerini karşılaştırdı.','Çevirmenin önceliği nedir?','Anlamı bağlamdan ve karşılaştırmalı incelemeden hareketle belirlemek.','Metni olabildiğince kısa çevirmek.|Bütün terimleri kaldırmak.|Yalnızca ilk akla gelen anlamı kullanmak.|Metni başka bir türe dönüştürmek.','Farklı bağlamlar terimin anlamını belirlemeye yardımcı olmuştur.'],
 ['paragraphStructure','Bir çalışma odasında duvarların rengi değiştirilmiş, ancak akşamları yaşanan okuma güçlüğü sürmüştür. Bunun üzerine masalara yönü ayarlanabilir lambalar yerleştirilmiştir.','İkinci cümle ilk cümleyle nasıl ilişkilidir?','Çözülmeyen soruna yönelik yeni bir müdahaleyi bildirir.','İlk cümledeki olayı reddeder.|Renklerin tarihçesini anlatır.|Bir kişiyi tanık gösterir.|İki farklı mekânı karşılaştırır.','Okuma güçlüğü sürdüğü için yeni bir aydınlatma çözümü denenmiştir.'],
 ['paragraphStructure','Bir ürün tasarımının başarısı sadece görünüşüne bağlı değildir. Örneğin güzel görünen bir çantanın askıları kısa sürede kopuyorsa kullanıcı üründen memnun kalmayabilir.','İkinci cümlenin anlatımdaki görevi nedir?','İlk yargıyı somut bir örnekle desteklemek.','Kavramın sözlük tanımını vermek.|Önceki yargıyı tamamen çürütmek.|Olayları tarih sırasına dizmek.|Bir araştırmanın sayısal sonuçlarını vermek.','Çanta örneği görünüşün tek ölçüt olmadığını somutlaştırır.'],
 ['sentenceMeaning','','Hangisinde bir eylemin amacı belirtilmiştir?','Notları daha kolay bulabilmek için dosyaları etiketledi.','Dosyaları etiketlediği için arşiv düzenlendi.|Dosyaları dün etiketledi.|Dosyaları etiketlemiş olabilir.|Dosyaları etiketlerse arşive kaldıracağız.','Etiketlemenin hedefi notları daha kolay bulmaktır.'],
 ['sentenceMeaning','','Hangisi gerçekleşmesi kesin olmayan bir duruma ilişkin varsayım içerir?','Diyelim ki toplantı ertelendi; bu durumda programı değiştiririz.','Toplantı yarım saat önce bitti.|Toplantının ertelendiğini duyurdu.|Toplantı salonunu temizledi.|Toplantıya erken geldi.','Diyelim ki ifadesi bir durumu gerçekleşmiş kabul ederek düşünmeyi sağlar.'],
 ['verbalLogic','','A, B, C ve D kutuları soldan sağa diziliyor. D en solda, C hemen A’nın sağında, B en sağda. Soldan üçüncü kutu hangisidir?','C','A|B|D|Belirlenemez','D ve B uçlardadır; A ile C ortada bu sırayla bulunur.'],
 ['verbals','','“Yürürken telefonuna bakmadı.” cümlesinde zarf-fiil hangisidir?','Yürürken','telefonuna|bakmadı|yürür|telefon','-ken eki, yan eylemin zamanını bildirir.'],
 ['wordTypes','','“İki öğrenci sessizce bekledi.” cümlesinde sessizce sözcüğünün görevi nedir?','Durum zarfı','Belgisiz sıfat|Kişi zamiri|Bağlaç|Sayı sıfatı','Nasıl bekledi? Sessizce. Eylemin gerçekleşme biçimini belirtir.'],
 ['morph062','','“Tuzsuzluk” sözcüğünde kaç yapım eki vardır?','2','0|1|3|4','Tuz-suz-luk: -suz ve -luk yeni sözcük oluşturur.'],
 ['sentenceParts','','“Ressam duvarı öğleye kadar boyadı.” cümlesinde belirtili nesne hangisidir?','duvarı','Ressam|öğleye kadar|boyadı|duvarı öğleye kadar','Neyi boyadı? Duvarı.']
];
const newIds070=[];
for(const [i,[topic,passage,prompt,correct,wrong,solution]] of practice070.entries()){
 const id='v070p'+String(i+1).padStart(3,'0'),answer=(i*3+1)%5,options=wrong.split('|');options.splice(answer,0,correct);
 if(!topicBy(topic)||options.length!==5||new Set(options).size!==5||questionBank.some(q=>q.id===id))throw Error(id);
 questionBank.push({id,topic,prompt,options,answer,solution,...(passage?{passage}:{}),difficulty:i<8?'Orta':'Kolay',difficultyBasis:'editorial-estimate',hint:'Metindeki dayanağı veya sözcüğün görevini belirle.',feedback:options.map((_,j)=>j===answer?'':solution),sourceRefs:officialTopicSources[topic].map(x=>x[0]),sourceStatus:passage?'passage-evidence':'original-language-reasoning',sourceEvidence:solution});newIds070.push(id);
}
const lessons070=[
 ['paragraph','Sorunun nedeni ile belirtisi','Paragrafta gözlenen sorunla bu sorunu ortaya çıkaran etkeni ayır.','Belirti → araştırma → neden → çözüm','Bir yazıcı sürekli kâğıt sıkıştırıyor. Teknisyen daha az kâğıt koymak yerine bozuk silindiri değiştiriyor. Ana düşünce?',['Kâğıt sıkışması belirtidir; bozuk silindir nedendir.','Nedene yönelik müdahale vurgulanır.'],'Metinde gösterilmeyen nedenleri uydurma.'],
 ['paragraphStructure','Yeni müdahalenin işlevi','Bir cümlede sorun, sonraki cümlede bu sorunu gidermeye yönelik işlem anlatılabilir.','Sorun → çözüm','Sınıfın havası ağırdı. Pencereler açılarak oda havalandırıldı. İkinci cümlenin görevi?',['İlk cümle sorunu bildirir.','İkinci cümle çözümü gösterir.'],'Zaman sırası ile çözüm ilişkisini birbirine karıştırma.'],
 ['sentenceMeaning','Amaç ve neden ayrımı','Amaç, ulaşılmak istenen sonucu; neden, gerçekleşmiş eylemin gerekçesini bildirir.','Ne amaçla? / Neden?','“Otobüse yetişmek için hızlı yürüdü.” ifadesinde hangi ilişki vardır?',['Yetişmek hedeflenen sonuçtur.','Amaç-sonuç ilişkisi vardır.'],'İçin sözcüğünün tek başına ilişkiyi belirlediğini düşünme.'],
 ['verbalLogic','Bitişik yerleşim bloğu','Hemen sağında veya solunda koşulu iki ögenin yan yana olmasını zorunlu kılar.','Bitişik ögeleri blok kabul et.','Dört rafın ilkinde K, sonuncusunda L var; M hemen N’nin sağında. Sıra?',['K ve L uçlara yerleşir.','Orta iki yer N, M olur; K N M L.'],'Sağında ile hemen sağında koşullarını ayır.'],
 ['wordTypes','Eylemin gerçekleşme biçimi','Bir sözcük fiilin nasıl gerçekleştiğini belirtiyorsa durum zarfı olabilir.','Fiile nasıl? sorusu','“Çocuk dikkatlice dinledi.” dikkatlice hangi türdedir?',['Nasıl dinledi? Dikkatlice.','Durum zarfıdır.'],'Sözcüğü bağlamından koparıp sınıflandırma.'],
 ['morph062','Birden fazla yapım eki','Bir kökten önce yeni bir sözcük, sonra o sözcükten başka bir sözcük türetilebilir.','Kök → yapım eki → yapım eki','“Yağsızlık” sözcüğündeki yapım ekleri?',['Yağ-sız: nitelik bildiren sözcük.','Yağ-sız-lık: yeni isim; iki yapım eki.'],'Son eki otomatik olarak çekim eki sayma.']
];
for(const [id,title,text,rule,example,steps,pitfall] of lessons070)topicBy(id).sections.push({title,text,rule,example,steps,pitfall});
// Route derives only from the current profile and actual first-attempt, exam and review records.
function routeRows070(rows,weak=[]){
 const w=new Set(weak);
 return [...rows].sort((a,b)=>{
  const score=r=>{const n=r.answered+r.examSeen;return n>=3?Math.round(100*(1-(r.right+r.examRight)/n)):n?45:40;};
  return Number(b.due>0)-Number(a.due>0)||score(b)-score(a)||Number(w.has(b.topic.subject))-Number(w.has(a.topic.subject))||b.due-a.due||Number(a.lesson)-Number(b.lesson)||a.topic.title.localeCompare(b.topic.title,'tr');
 });
}
function route070(){
 reviewSync();const st=studyStats(),remaining={minutes:Math.max(0,s.minutes-st.minutes),questions:Math.max(0,s.questions-st.questions),topics:Math.max(0,s.topics-st.topics),quota:Math.max(0,50-todayQuota())};
 const ready=reviewRows().filter(r=>r.ready),rows=routeRows070(adaptiveRows058(),s.weak),tasks=[];
 let budget=remaining.minutes;
 const add=(task)=>{tasks.push(task);budget-=task.minutes;};
 const reviews=reviewReadyQueue(ready).slice(0,Math.min(5,budget));
 if(reviews.length)add({kind:'review',title:'Hazır tekrarlar',ids:reviews,minutes:reviews.length,reason:'Tekrar tarihi gelen sorular'});
 const pending=rows.filter(r=>!r.lesson);
 const partial=pending.find(r=>lessonStep(r.topic.id)>0),lesson=partial||pending[0];
 if(remaining.topics>0&&lesson&&budget>=5){const minutes=Math.min(10,budget);add({kind:'lesson',title:lesson.topic.title,id:lesson.topic.id,minutes,reason:partial?'Yarım kalan ders':s.weak.includes(lesson.topic.subject)?'Seçtiğin zorlandığın derslerden biri':'Tamamlanmamış konu'});}
 const limit=Math.min(10,remaining.questions,remaining.quota,Math.floor(budget/2));
 const priority=lesson&&tasks.some(t=>t.kind==='lesson')?[lesson,...rows.filter(r=>r!==lesson)]:rows;
 const ids=adaptiveIds058(priority,limit);
 if(ids.length)add({kind:'quiz',title:ids.length+' yeni soru',ids,minutes:ids.length*2,reason:'Kalan hedef ve ücretsiz kota'});
 return {remaining,tasks,ready:ready.length,estimated:remaining.minutes-budget,unallocated:budget};
}
function routeMarkup070(p=route070()){
 const labels={review:'Tekrara başla',lesson:'Derse git',quiz:'Testi başlat'};
 return '<section class="card route070" id="route070"><small>FOKSİ · GÜNLÜK ROTA</small><h2>Bugünkü kişisel çalışma planın</h2><p class="muted">Kayıtlı çalışma süresi, günlük hedef ve soru geçmişine göre cihazda hesaplanır.</p><div class="route-metrics070"><div><b>'+p.remaining.minutes+'</b><small>dk hedefe kalan</small></div><div><b>'+p.remaining.questions+'</b><small>soru hedefe kalan</small></div><div><b>'+p.ready+'</b><small>hazır tekrar</small></div></div>'+(p.tasks.length?'<p><b>Önerilen tur · yaklaşık '+p.estimated+' dk</b></p>'+p.tasks.map((t,i)=>'<article class="route-step070"><div><small>ADIM '+(i+1)+' · ~'+t.minutes+' dk</small><h3>'+esc(t.title)+'</h3><p>'+esc(t.reason)+'</p></div>'+eduBtn(labels[t.kind],'routeRun070',t.kind,'primary')+'</article>').join(''):'<p>'+(p.remaining.minutes===0?'Bugünkü süre hedefine ulaştın. İstersen serbestçe çalışabilirsin.':p.remaining.quota===0?'Yeni soru kotası dolmuş olabilir. Tekrar ve ders araçlarını kullanabilirsin.':'Mevcut hedeflere uygun yeni rota adımı yok. Hedeflerini veya çalışma araçlarını kontrol et.')+'</p>')+'<small>Süreler yaklaşık öneridir; tekrar süresi mevcut ders/soru sayacına eklenmez. Rota her açılışta güncellenir, puan veya seviye garantisi vermez.</small></section>';
}
function routeRun070(kind){
 if(!s.done)return false;
 const task=route070().tasks.find(t=>t.kind===kind);
 if(!task){tab='Koç';home();return false;}
 if(kind==='lesson'){openLesson(task.id);return true;}
 if(kind==='quiz'){startQuiz('all',task.ids);return true;}
 if(kind==='review'){
  leaveEducation();reviewFilter='all';reviewSession={level:s.level,ids:[...task.ids],index:0,selected:null,result:null,correct:0,wrong:0};renderReview();return true;
 }
 return false;
}
const baseCoach070=coachView;
coachView=function(){
 const original=baseCoach070(),marker='<section class="card coach-timer">';
 return original.replace(marker,()=>routeMarkup070()+marker).replace('Bugünkü standart plan','Elle işaretlenen kontrol listesi').replace('Standart öneri: önce konuyu oku, sonra kısa bir test çöz. Sonunda notlarını gözden geçir.','Bugünkü rota kayıtlı ilerlemene göre yenilenir. İstersen çalışma araçlarından bağımsız bir çalışma da yapabilirsin.').replace('AI sohbeti ve Premium kişisel rota henüz bağlı değil.','Bu kişisel rota yerel kurallarla çalışır; çevrimiçi AI sohbeti ve Premium servisleri henüz bağlı değil.');
};
const baseDashboard070=dashboard;
dashboard=function(){return baseDashboard070().replace('<div class="section-head"><h2>Çalışma araçları</h2></div>',()=>'<section class="card route-shortcut070"><div><b>Kişisel günlük rota</b><small>Hazır tekrarlar, eksik konular ve soru hedefin</small></div>'+eduBtn('Rotayı aç','tab','Koç','primary')+'</section><div class="section-head"><h2>Çalışma araçları</h2></div>');};
function routeAction070(a,v){if(a!=='routeRun070')return false;routeRun070(v);return true;}
const basePack070=packBackup057;packBackup057=function(){return {...basePack070(),appVersion:'0.7.0'}};

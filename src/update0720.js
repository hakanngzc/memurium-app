// V0.7.20: comparable exam cohorts, two-week study report and lab recommendations.
// All results are derived from existing profile-local records; no new storage.
function examCohorts0720(history=examHistory(),level=s.level){
 const groups=new Map();
 const ordered=history.filter(r=>r.level===level&&Number.isFinite(r.ended)).slice().sort((a,b)=>a.ended-b.ended);
 for(const r of ordered){
  const e=examBy(r.exam);if(!e||!Array.isArray(r.answers)||r.answers.length!==e.ids.length||!e.ids.length)continue;
  const st=examStats(r),distribution=Object.entries(st.bySubject).sort(([a],[b])=>a.localeCompare(b,'tr')).map(([name,x])=>name+' '+x.total).join(' / ');
  const key=e.type+'|'+distribution+'|'+e.minutes,group=groups.get(key)||{key,type:e.type,distribution,minutes:e.minutes,total:st.total,rows:[],seen:new Set()};
  const repeated=group.seen.has(e.id);group.seen.add(e.id);group.rows.push({title:e.title,ended:r.ended,net:st.net,correct:st.correct,wrong:st.wrong,blank:st.blank,repeated});groups.set(key,group);
 }
 return [...groups.values()].map(({seen,...g})=>{const first=g.rows.filter(x=>!x.repeated),latest=g.rows.at(-1);return {...g,distinct:first.length,repeats:g.rows.length-first.length,delta:first.length>1?first.at(-1).net-first[0].net:null,latest:latest.ended};}).sort((a,b)=>b.latest-a.latest);
}
function cohortMarkup0720(){
 const groups=examCohorts0720(),sign=n=>(n>0?'+':'')+examNet(n);
 if(!groups.length)return '<details class="card insight0720"><summary>Karşılaştırılabilir denemeler</summary><p>Bir deneme tamamladığında kendi sonuçların burada yer alacak.</p></details>';
 return '<details class="card insight0720"><summary>Karşılaştırılabilir denemeler · '+groups.length+' grup</summary><p class="muted">Yalnızca türü, ders başına soru sayısı ve süresi aynı olan sonuçlar birlikte gösterilir. Net değişimine her farklı denemenin kayıtlı ilk çözümü katılır.</p>'+groups.map(g=>'<article class="insight-group0720"><h3>'+esc(g.type)+' · '+g.total+' soru · '+g.minutes+' dk</h3><small>'+esc(g.distribution)+'</small><p>'+g.distinct+' farklı deneme · '+g.repeats+' tekrar</p>'+g.rows.slice(-8).map(r=>'<div class="insight-row0720"><div><b>'+esc(r.title)+'</b><small>'+new Date(r.ended).toLocaleDateString('tr-TR')+(r.repeated?' · Tekrar':' · İlk kayıt')+'</small></div><strong>'+examNet(r.net)+'</strong><div class="insight-axis0720" aria-hidden="true"><i style="width:'+Math.abs(r.net)/(r.net<0?g.total/4:g.total)*50+'%;'+(r.net<0?'right:50%;background:#b85a50':'left:50%;background:#159b8b')+'"></i></div><small>'+r.correct+' D · '+r.wrong+' Y · '+r.blank+' B</small></div>').join('')+'<p><b>'+(g.delta===null?'Karşılaştırma için farklı bir deneme gerekli.':'İlk kayıtlar arası net farkı: '+sign(g.delta))+'</b></p></article>').join('')+'<small>Son 20 kayıt sınırı geçerlidir. Eşit soru dağılımı eşit zorluk anlamına gelmez; resmî puan tahmini değildir.</small></details>';
}
function weeklyStudy0720(now=new Date(),level=s.level){
 const date=new Date(now);date.setHours(0,0,0,0);
 const days=Array.from({length:14},(_,i)=>{const d=new Date(date);d.setDate(d.getDate()-13+i);return {day:dayKey(d),label:d.toLocaleDateString('tr-TR',{weekday:'short'}),questions:0,correct:0,lessons:0,seconds:0,focus:0,exams:0,examQuestions:0,labTasks:0};});
 const byDay=new Map(days.map(d=>[d.day,d])),practice=new Map(questionBank.map(q=>[q.id,q]));
 for(const e of eventsFor(level)){const d=byDay.get(e.day);if(!d)continue;d.seconds+=e.seconds;if(e.kind==='lesson')d.lessons++;else{d.questions++;if(e.kind==='interactive'?e.correct:practice.get(e.id)?.answer===e.selected)d.correct++;}}
 for(const r of s.coach.history){if(r.level!==level)continue;const d=byDay.get(dayKey(new Date(r.ended)));if(d)d.focus+=r.seconds;}
 for(const r of examHistory(level)){const d=byDay.get(dayKey(new Date(r.ended))),e=examBy(r.exam);if(d&&e){d.exams++;d.examQuestions+=e.ids.length;}}
 for(const r of s.labProgress){if(r.level!==level)continue;const d=byDay.get(r.day);if(d)d.labTasks++;}
 const summarize=rows=>{const totals={questions:0,correct:0,lessons:0,seconds:0,focus:0,exams:0,examQuestions:0,labTasks:0,activeDays:0};for(const d of rows){for(const k of Object.keys(totals))if(k!=='activeDays')totals[k]+=d[k];if(d.questions||d.lessons||d.focus||d.exams||d.labTasks)totals.activeDays++;}return {...totals,accuracy:totals.questions?Math.round(100*totals.correct/totals.questions):null};};
 return {days,current:summarize(days.slice(7)),previous:summarize(days.slice(0,7))};
}
function weeklyMarkup0720(){
 const w=weeklyStudy0720(),a=w.current,b=w.previous,sign=n=>(n>0?'+':'')+n;
 const metrics=[['Yeni soru kaydı',a.questions,b.questions],['Tamamlanan konu',a.lessons,b.lessons],['Deneme oturumu',a.exams,b.exams],['Laboratuvar görevi',a.labTasks,b.labTasks],['Aktif gün',a.activeDays,b.activeDays],['Odak (dk)',Math.floor(a.focus/60),Math.floor(b.focus/60)]];
 const max=Math.max(1,...w.days.map(d=>d.questions));
 return '<details class="card insight0720" open><summary>Haftalık gelişim</summary><p class="muted">Bugün dahil son 7 gün / önceki 7 gün</p><div class="insight-metrics0720">'+metrics.map(([label,x,y])=>'<div><small>'+label+'</small><b>'+x+'</b><span>Önceki: '+y+' · '+sign(x-y)+'</span></div>').join('')+'</div><h3>Günlük yeni soru kaydı</h3><div class="insight-week0720">'+w.days.slice(7).map(d=>'<div><b>'+d.questions+'</b><div><i style="height:'+100*d.questions/max+'%"></i></div><small>'+esc(d.label)+'</small></div>').join('')+'</div><p>Doğruluk: '+(a.accuracy===null?'Ölçüm yok':'%'+a.accuracy)+(a.accuracy!==null&&b.accuracy!==null?' · '+sign(a.accuracy-b.accuracy)+' yüzde puan':'')+'</p><p>Denemelerde toplam '+a.examQuestions+' soru sunuldu; bunlar yeni pratik sorulara eklenmez. Ders/soru süresi '+Math.floor(a.seconds/60)+' dk, odak süresi ayrı.</p><small>İlk kaydedilen pratik/etkileşimli cevaplar, tamamlanan dersler ve deney görevleri sayılır; tekrarlar bu kayıtları çoğaltmaz. Geçmişi silinen oturumlar ölçülemez.</small></details>';
}
function labRoute0720(){
 const priorities=examFocus0719(examHistory()[0])?.priorities||[],rank=new Map(priorities.map((t,i)=>[t.id,i]));
 return labTools.map(t=>({t,count:labCount(t.id),priority:rank.has(t.topic)?rank.get(t.topic):99})).filter(x=>!x.count).sort((a,b)=>a.priority-b.priority).slice(0,3);
}
function labRouteMarkup0720(){
 const rows=labRoute0720();if(!rows.length)return '';
 return '<section class="card insight0720"><small>FOKSİ · DENEY ROTASI</small><h2>Öğrendiklerini dene</h2><p>Son denemedeki eksik konularla eşleşen henüz denenmemiş laboratuvarlar önce gelir. Eşleşme yoksa sıradaki keşifler gösterilir.</p>'+rows.map(({t,priority})=>'<div class="insight-lab0720"><div><b>'+esc(t.title)+'</b><small>'+(priority<99?'Öncelikli deneme konusu':'Henüz deney kaydı yok')+'</small></div>'+eduBtn('Keşfet','labOpen',t.id,'choice')+'</div>').join('')+'</section>';
}
const previousLobby0720=examLobby;examLobby=function(){return previousLobby0720().replace('<details class="card exam-history064">',()=>cohortMarkup0720()+'<details class="card exam-history064">');};
const previousCoach0720=coachView;coachView=function(){return previousCoach0720().replace('<section class="card"><h2>Son 7 gün</h2>',()=>weeklyMarkup0720()+labRouteMarkup0720()+'<section class="card"><h2>Son 7 gün</h2>');};
const previousPack0720=packBackup057;packBackup057=function(){return {...previousPack0720(),appVersion:'0.7.20'};};

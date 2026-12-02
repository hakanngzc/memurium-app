// V0.7.2: period-specific topic drilldown, separate denominators, no inferred mastery.
let topicSubject072='all',topicFilter072='attention',topicPage072=1;
function topicRows072(period=progressPeriod071,level=s.level,day=dayKey()){
 const cutoff=period==='all'?null:reviewDay(day,-(period==='30'?29:6));
 const inRange=d=>d<=day&&(!cutoff||d>=cutoff);
 const rows=new Map(educationContent.topics.map(t=>[t.id,{topic:t,done:false,practice:0,practiceRight:0,interactive:0,interactiveRight:0,exam:0,examRight:0,examWrong:0,examBlank:0,due:0,remaining:0}]));
 const bank=new Map(questionBank.map(q=>[q.id,q])),seen=new Set();
 for(const e of s.activity){if(e.level!==level)continue;if(e.kind==='lesson'){const r=rows.get(e.id);if(r)r.done=true;continue;}if(e.kind!=='answer')continue;const q=bank.get(e.id),r=rows.get(q?.topic);if(!r||seen.has(e.id))continue;seen.add(e.id);if(inRange(e.day)){r.practice++;if(e.selected===q.answer)r.practiceRight++;}}
 for(const q of questionBank)if(!seen.has(q.id)){const r=rows.get(q.topic);if(r)r.remaining++;}
 for(const e of s.interactive){if(e.level!==level||!inRange(e.day))continue;const r=rows.get(interactiveBy(e.id)?.topic);if(r){r.interactive++;if(e.correct)r.interactiveRight++;}}
 for(const e of s.examState.history){if(e.level!==level||!inRange(dayKey(new Date(e.ended))))continue;const ex=examBy(e.exam);if(!ex)continue;for(const [i,id] of ex.ids.entries()){const q=examQ(id),r=rows.get(q?.topicId);if(!r)continue;r.exam++;if(e.answers[i]===null)r.examBlank++;else if(e.answers[i]===q.answer)r.examRight++;else r.examWrong++;}}
 for(const e of s.reviews){if(e.level!==level||e.due>day)continue;const q=reviewQuestion(e.id),r=rows.get(q?.topicId||q?.topic);if(r)r.due++;}
 return [...rows.values()].map(r=>({...r,observed:r.practice+r.interactive+r.exam,misses:r.practice-r.practiceRight+r.interactive-r.interactiveRight+r.examWrong+r.examBlank}));
}
function topicStatus072(r){return r.due>0?'due':r.misses>0?'missed':r.observed===0?'unmeasured':r.observed<5?'limited':'observed';}
function topicSelect072(rows,subject=topicSubject072,filter=topicFilter072){
 return rows.filter(r=>subject==='all'||r.topic.subject===subject).filter(r=>filter==='all'||(filter==='attention'?r.due>0||r.misses>0:filter==='unmeasured'?r.observed===0:filter==='done'?r.done:false)).sort((a,b)=>Number(b.due>0)-Number(a.due>0)||b.due-a.due||b.misses-a.misses||a.topic.title.localeCompare(b.topic.title,'tr'));
}
function topicView072(){
 leaveEducation();reviewSync();
 const all=topicRows072(),rows=topicSelect072(all),pages=Math.max(1,Math.ceil(rows.length/12));topicPage072=Math.max(1,Math.min(pages,topicPage072));
 const labels={due:'Hazır tekrar var',missed:'Yanlış veya boş var',unmeasured:'Bu dönemde ölçüm yok',limited:'Az sayıda kayıt',observed:'Kayıt mevcut'};
 const periods=[['7','7 gün'],['30','30 gün'],['all','Tümü']],filters=[['attention','Tekrar / yanlış'],['unmeasured','Ölçülmemiş'],['done','Dersi biten'],['all','Tüm konular']];
 const choices=(a,arr,current)=>arr.map(([v,t])=>'<button data-a="'+a+'" data-v="'+esc(v)+'" aria-pressed="'+(v===current)+'">'+esc(t)+'</button>').join('');
 set(header('Konu karnem')+'<p>'+esc(s.level)+' · Gerçek çalışma kayıtların</p><div class="progress-tabs071">'+choices('topicPeriod072',periods,progressPeriod071)+'</div><section class="card"><h2>Konularını incele</h2><p>Yanlış ve boş cevapları, ilk test ve interaktif cevapları, deneme karşılaşmalarını ayrı gör. Tekrar çözülen denemeler de sayılır. Az kayıt kesin seviye göstermez.</p><label for="topicSubject072">Ders</label><select id="topicSubject072">'+[['all','Tüm dersler'],...subjects.map(x=>[x,x])].map(([v,t])=>'<option value="'+esc(v)+'" '+(v===topicSubject072?'selected':'')+'>'+esc(t)+'</option>').join('')+'</select><div class="topic-filters072">'+choices('topicFilter072',filters,topicFilter072)+'</div><small>'+rows.length+' konu · '+topicPage072+'/'+pages+' sayfa</small></section>'+ (rows.length?rows.slice((topicPage072-1)*12,topicPage072*12).map(r=>'<article class="card progress-subject071"><small>'+esc(r.topic.subject)+' · '+labels[topicStatus072(r)]+'</small><h2>'+esc(r.topic.title)+'</h2><div class="progress-grid071"><div><small>İlk test</small><b>'+r.practiceRight+'/'+r.practice+'</b></div><div><small>İlk interaktif</small><b>'+r.interactiveRight+'/'+r.interactive+'</b></div><div><small>Deneme</small><b>'+examNet(r.examRight-r.examWrong/4)+' net</b><small>'+r.examRight+'D · '+r.examWrong+'Y · '+r.examBlank+'B</small></div></div><p>'+r.due+' hazır tekrar · '+r.remaining+' yeni test sorusu · '+(r.done?'Ders tamamlandı':'Ders tamamlanmadı')+' (tüm zamanlar)</p><div class="topic-actions072">'+eduBtn('Derse git','lesson',r.topic.id,'choice')+(r.remaining&&todayQuota()<50?eduBtn('Yeni soru çöz','topicQuiz072',r.topic.id,'choice'):'')+'</div></article>').join(''):'<section class="card"><p>Bu filtrede konu bulunmuyor. Tüm konuları veya başka bir dönemi seç.</p></section>')+(pages>1?'<div class="topic-actions072">'+(topicPage072>1?eduBtn('Önceki','topicPage072','prev','plain'):'')+(topicPage072<pages?eduBtn('Sonraki','topicPage072','next','plain'):'')+'</div>':'')+eduBtn('Gelişim merkezine dön','progress057','','wide plain')+nav());
}
function topicAction072(a,v){
 if(a==='topicOpen072'){topicSubject072=subjects.includes(v)?v:'all';topicFilter072='attention';topicPage072=1;topicView072();return true;}
 if(a==='topicPeriod072'){if(['7','30','all'].includes(v)){progressPeriod071=v;topicPage072=1;topicView072();}return true;}
 if(a==='topicFilter072'){if(['attention','unmeasured','done','all'].includes(v)){topicFilter072=v;topicPage072=1;topicView072();}return true;}
 if(a==='topicPage072'){if(['prev','next'].includes(v)){topicPage072+=v==='next'?1:-1;topicView072();}return true;}
 if(a==='topicQuiz072'){if(!topicBy(v)||todayQuota()>=50)return true;const rows=adaptiveRows058().filter(r=>r.topic.id===v),ids=adaptiveIds058(rows,Math.min(10,Math.max(0,50-todayQuota())));if(ids.length)startQuiz('all',ids);else topicView072();return true;}
 return false;
}
function topicSubjectChange072(v){topicSubject072=subjects.includes(v)?v:'all';topicPage072=1;topicView072();}
const baseProgress072=progressView057;
progressView057=function(){baseProgress072();const marker='<article class="card progress-subject071">';app.innerHTML=app.innerHTML.replace(marker,()=>'<section class="card"><h2>Konu karnem</h2><p>Yanlışlarını ve ölçülmemiş konuları tek tek incele.</p>'+eduBtn('Konu karnesini aç','topicOpen072','all','wide primary')+'</section>'+marker).replace(/(<button[^>]*data-a="course"[^>]*data-v="([^"]+)"[^>]*>Konulara git<\/button>)/g,(_m,b,subject)=>b+eduBtn('Konu karnesi','topicOpen072',subject,'wide plain'));};
const basePack072=packBackup057;packBackup057=function(){return {...basePack072(),appVersion:'0.7.2'};};

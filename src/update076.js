// V0.7.6: bounded exam review, combined subject/status filters, same-exam comparison.
let examReviewResult076=null,examReviewFilter076='needs',examReviewSubject076='all',examReviewPage076=1;
const EXAM_REVIEW_PAGE076=10;
function examReviewSlice076(r,filter='needs',subject='all',page=1){
 const items=examReview059(r,filter).filter(x=>subject==='all'||x.q.subject===subject);
 const pages=Math.max(1,Math.ceil(items.length/EXAM_REVIEW_PAGE076));
 const safe=Math.min(pages,Math.max(1,Number.isInteger(page)?page:1));
 return {items:items.slice((safe-1)*EXAM_REVIEW_PAGE076,safe*EXAM_REVIEW_PAGE076),total:items.length,pages,page:safe};
}
function examReviewModel076(r,filter){
 if(examReviewResult076!==r){examReviewResult076=r;examReviewSubject076='all';examReviewPage076=1;}
 if(examReviewFilter076!==filter){examReviewFilter076=filter;examReviewPage076=1;}
 const p=examReviewSlice076(r,filter,examReviewSubject076,examReviewPage076);examReviewPage076=p.page;return p;
}
function examReviewControls076(r,p){
 const subjects076=[...new Set(examBy(r.exam).ids.map(id=>examQ(id).subject))];
 return '<label for="examSubject076">Ders</label><select id="examSubject076">'+[['all','Tüm dersler'],...subjects076.map(x=>[x,x])].map(([v,t])=>'<option value="'+esc(v)+'" '+(v===examReviewSubject076?'selected':'')+'>'+esc(t)+'</option>').join('')+'</select><p role="status">'+p.total+' soru · '+p.page+'/'+p.pages+' sayfa</p>'+(p.total?'':'<p>Bu filtreye uygun soru bulunamadı.</p>');
}
function examReviewNav076(p){
 return p.pages>1?'<div class="topic-actions072" role="group" aria-label="Soru inceleme sayfası">'+(p.page>1?eduBtn('Önceki','examPage076','prev','plain'):'<button disabled>Önceki</button>')+(p.page<p.pages?eduBtn('Sonraki','examPage076','next','plain'):'<button disabled>Sonraki</button>')+'</div>':'';
}
function examReviewSubjectChange076(value){
 if(!result059||result059.level!==s.level||!examHistory().includes(result059))return;
 examReviewSubject076=examBy(result059.exam).ids.some(id=>examQ(id).subject===value)?value:'all';examReviewPage076=1;renderExamResult059(result059,filter059);
}
function examReviewAction076(a,v){
 if(a!=='examPage076')return false;
 if(result059&&result059.level===s.level&&examHistory().includes(result059)&&['prev','next'].includes(v)){
  examReviewPage076+=v==='next'?1:-1;renderExamResult059(result059,filter059);
  $('examSubject076')?.scrollIntoView?.({block:'start'});
 }return true;
}
function examPrior076(r,history=examHistory()){
 if(!r||r.level!==s.level||!history.includes(r))return null;
 return history.filter(x=>x!==r&&x.level===r.level&&x.exam===r.exam&&x.ended<r.ended).sort((a,b)=>b.ended-a.ended)[0]||null;
}
function examComparison076(r){
 const prior=examPrior076(r);if(!prior)return '';
 const a=examStats(prior),b=examStats(r),delta=b.net-a.net,fmt=x=>(x>0?'+':'')+examNet(x);
 return '<details class="card"><summary><b>Aynı denemede önceki sonucum</b></summary><p>'+esc(new Date(prior.ended).toLocaleDateString('tr-TR'))+' tarihli önceki sonuçla karşılaştırma.</p><div class="progress-grid071"><div><small>Önceki</small><b>'+examNet(a.net)+'</b></div><div><small>Bu sonuç</small><b>'+examNet(b.net)+'</b></div><div><small>Net farkı</small><b>'+fmt(delta)+'</b></div></div>'+Object.keys(b.bySubject).map(k=>{const p=a.bySubject[k],n=b.bySubject[k];return '<p>'+esc(k)+' · '+fmt((n.correct-n.wrong/4)-(p.correct-p.wrong/4))+' net</p>';}).join('')+'<small>Aynı soruları yeniden görmek sonucu etkileyebilir. Bu karşılaştırma KPSS puanı veya bağımsız seviye ölçümü değildir.</small></details>';
}
const basePack076=packBackup057;packBackup057=function(){return {...basePack076(),appVersion:'0.7.6'};};

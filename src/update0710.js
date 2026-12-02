// V0.7.10: independent full-mock subject review, no new persisted state.
function fullSubjectModel0710(history=examHistory(),level=s.level){
 const all=history.filter(r=>r.level===level&&examBy(r.exam)?.type==='Tam'&&examBy(r.exam).ids.length===120&&r.answers?.length===120).sort((a,b)=>a.ended-b.ended);
 const seen=new Set(),first=all.filter(r=>{if(seen.has(r.exam))return false;seen.add(r.exam);return true;});
 const rows=new Map();
 for(const r of first){for(const [subject,v] of Object.entries(examStats(r).bySubject)){
  const x=rows.get(subject)||{subject,total:0,correct:0,wrong:0,blank:0};for(const key of ['total','correct','wrong','blank'])x[key]+=v[key];rows.set(subject,x);
 }}
 return {attempts:all.length,distinct:first.length,repeated:all.length-first.length,rows:[...rows.values()].map(x=>({...x,net:x.correct-x.wrong/4,loss:x.blank+1.25*x.wrong,lossRate:(x.blank+1.25*x.wrong)/x.total})).sort((a,b)=>b.lossRate-a.lossRate||a.subject.localeCompare(b.subject,'tr'))};
}
function fullSubjectMarkup0710(history=examHistory()){
 const m=fullSubjectModel0710(history);
 if(!m.distinct)return '<details class="card trend065"><summary>Ders bazında deneme analizi</summary><p>İlk tam denemeni bitirdiğinde derslere göre doğru, yanlış ve boş dağılımını burada göreceksin.</p></details>';
 return '<details class="card trend065"><summary>Ders bazında deneme analizi · '+m.distinct+' farklı deneme</summary><p class="muted">Her tam denemenin cihazda kayıtlı en eski sonucu kullanılır. '+m.repeated+' tekrar oturumu bu analize katılmadı. En fazla son 20 kayıt kullanılabilir; silinmiş eski kayıtlar bilinmez.</p>'+m.rows.map(x=>'<article class="progress-subject071"><h3>'+esc(x.subject)+'</h3><div class="progress-grid071"><div><small>Doğru</small><b>'+x.correct+'</b></div><div><small>Yanlış</small><b>'+x.wrong+'</b></div><div><small>Boş</small><b>'+x.blank+'</b></div></div><p>'+examNet(x.net)+' / '+x.total+' net · '+examNet(x.wrong/4)+' yanlış kesintisi</p><small>Tam nete göre fark: '+examNet(x.loss)+' · '+examNet(x.lossRate*100)+'%</small><div class="track"><i style="width:'+Math.max(0,Math.min(100,x.correct/x.total*100))+'%"></i></div></article>').join('')+'<p class="muted">Sıralama soru sayısına oranlanmış net farkına göredir. Boş sorunun farkı 1, yanlış sorunun farkı 1,25 nettir. Denemeler eşit zorlukta değildir; bu resmî puan veya seviye tahmini değildir.</p></details>';
}
const baseLobby0710=examLobby;examLobby=function(){return baseLobby0710().replace('<details class="card exam-history064">',()=>fullSubjectMarkup0710()+'<details class="card exam-history064">');};
const basePack0710=packBackup057;packBackup057=function(){return {...basePack0710(),appVersion:'0.7.10'};};

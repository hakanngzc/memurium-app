// Latest result from up to three distinct exams in the active profile.
function routeEvidence0731(history=examHistory(),level=s.level) {
 const attempts=history.filter(row=>row.level===level&&Number.isFinite(row.ended)).sort((a,b)=>b.ended-a.ended);
 const seenExams=new Set(),seenQuestions=new Set(),topics=new Map();
 for(const row of attempts){
  const exam=examBy(row.exam);
  if(!exam||seenExams.has(exam.id)||!Array.isArray(row.answers)||row.answers.length!==exam.ids.length) continue;
  const weight=3-seenExams.size;
  seenExams.add(exam.id);
  for(const [i,id] of exam.ids.entries()){
   const q=examQ(id);
   if(!q||seenQuestions.has(id)) continue;
   seenQuestions.add(id);
   const item=topics.get(q.topicId)??{total:0,loss:0};
   item.total+=weight;
   if(row.answers[i]!==q.answer) item.loss+=weight*(row.answers[i]===null?.8:1);
   topics.set(q.topicId,item);
  }
  if(seenExams.size===3) break;
 }
 return topics;
}
function routeRank0731(rows,weak=[],evidence=routeEvidence0731()) {
 const weakSubjects=new Set(weak);
 return rows.map(row=>{
  const recent=evidence.get(row.topic.id);
  const score=(row.answered-row.right+(recent?.loss??0)+.8)/(row.answered+(recent?.total??0)+2);
  return {row,score};
 }).sort((a,b)=>Number(b.row.due>0)-Number(a.row.due>0)||b.score-a.score||b.row.due-a.row.due||
  Number(weakSubjects.has(b.row.topic.subject))-Number(weakSubjects.has(a.row.topic.subject))||
  Number(a.row.lesson)-Number(b.row.lesson)||a.row.topic.title.localeCompare(b.row.topic.title,'tr')).map(x=>x.row);
}
function routePracticeIds0731(rows,limit){
 const queues=rows.filter(row=>row.remaining.length).map(row=>({ids:row.remaining,cursor:0}));
 const chosen=new Set();
 while(chosen.size<limit&&queues.some(q=>q.cursor<q.ids.length)){
  for(let offset=0;offset<queues.length&&chosen.size<limit;offset+=3){
   const slice=queues.slice(offset,offset+3);
   for(let pass=0;pass<2&&chosen.size<limit;pass++){
    for(const q of slice) if(chosen.size<limit&&q.cursor<q.ids.length) chosen.add(q.ids[q.cursor++]);
   }
  }
 }
 return [...chosen];
}

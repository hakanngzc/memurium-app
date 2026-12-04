const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const path = require('node:path');
const root = path.join(__dirname, '..');
const html = fs.readFileSync(process.argv[2] || path.join(root, 'index.html'), 'utf8');
const script = html.match(/<script>([\s\S]+)<\/script>/)[1];
const nodes = new Map();
const storage = new Map();
const context = vm.createContext({
  document: {getElementById(id) {
    if (!nodes.has(id)) nodes.set(id, {addEventListener(){},innerHTML:''});
    return nodes.get(id);
  }},
  window: {scrollTo(){},addEventListener(){}},
  localStorage: {getItem:key=>storage.get(key),setItem:(key,val)=>storage.set(key,val)},
  matchMedia:()=>({matches:true}),setTimeout(){},assert
});
const run = code=>vm.runInContext(code,context);
run(script);
const ledger = JSON.parse(fs.readFileSync(path.join(root,'tools/question-audit-053.json'),'utf8'));
const detailed = run('sources056.flatMap(group=>group[2].map(([id])=>id))');
const covered = new Set(detailed);
assert.equal(covered.size,22);
const pending=ledger.items.filter(i=>i.review==='topic_reference_only'&&!covered.has(i.id)).map(i=>i.id).sort();
const pendingAt056 = new Set(pending);
const currentLedger = new Map(run("examQuestions.map(q=>[q.id,q.sourceStatus])"));
for (const id of pendingAt056) assert.ok(['topic-reference','official-answer-reference','calculation-reviewed'].includes(currentLedger.get(id)), id);
run(`
const pool=[...questionBank,...examQuestions];
assert.ok(pool.length+interactiveBank.length>=1200);
assert.ok(educationContent.topics.length>=90);
assert.ok(readyCards().length>=284);
assert.equal(careerBank.length,2497);
assert.ok(exams.length>=19);
assert.ok(pool.every(q=>q.difficulty==='Kolay'||q.difficulty==='Orta'||q.difficulty==='Zor'));
for(const ex of exams) {
 assert.equal(new Set(ex.ids).size,ex.ids.length);
 assert.ok(ex.ids.every(id=>examQ(id)));
}
for(const q of pool) {
 assert.equal(q.options.length,5);
 assert.ok(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<5);
}
Object.assign(s,{level:'Önlisans',first:'Test',last:'Profil',skill:'Orta',step:6,done:true});
openLesson('fractions');moveLesson(1);assert.equal(lessonStep('fractions'),1);
s=load();openLesson('fractions');assert.equal(lessonSession.step,1);
assert.ok(courseListMarkup([topicBy('fractions')]).includes('Devam et'));
s.level='Lisans';openLesson('fractions');assert.equal(lessonSession.step,0);
s.level='Önlisans';openLesson('fractions');
while(lessonSession.step<topicBy('fractions').sections.length-1)moveLesson(1);
finishLesson();assert.equal(lessonStep('fractions'),0);assert.ok(isDone('lesson','fractions'));
assert.equal(normalize({...s,lessonSteps:{'Önlisans':{fractions:900}}}).lessonSteps['Önlisans'].fractions,undefined);
searchResults('INDIRIMDEN');assert.ok($('results').innerHTML.includes('data-v="percent"'));
searchResults('<x>');assert.ok($('results').innerHTML.includes('Sonuç bulunamadı'));
for(const [id,title] of lessons056){const step=topicBy(id).sections.find(section=>section.title===title);assert.ok(step,title);assert.ok(readyCards().some(c=>c.topic===id&&c.front===step.example),title);}
`);
console.log('Passed release checks: ledger membership, exam references, choices, counts, progress persistence, profile isolation, migration, search and flashcards.');

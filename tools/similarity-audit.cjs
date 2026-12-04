const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const [, , input = path.join(__dirname, '..', 'index.html'), output] = process.argv;
const html = fs.readFileSync(input, 'utf8');
const script = html.split('<script>')[1]?.split('</script>')[0];
if (!script) throw Error('Memurium HTML uygulama betiği bulunamadı.');
const app = { innerHTML: '', addEventListener() {}, querySelector() { return null; }, querySelectorAll() { return []; } };
const context = vm.createContext({
  document: { getElementById: id => id === 'app' ? app : null },
  window: { scrollTo() {} },
  localStorage: { getItem: () => null, setItem() {} },
  navigator: { onLine: false },
  setTimeout() {},
  matchMedia: () => ({ matches: true }),
  alert() {},
  confirm: () => true,
});
vm.runInContext(script, context);
const snapshot = vm.runInContext(`({
  version:packBackup057().appVersion,
  topics:validateOfficialTopicSources(),
  cards:readyCards().length,
  exams:exams.map(exam=>({id:exam.id, ids:exam.ids})),
  items:[...questionBank,...examQuestions,...interactiveBank].map(q=>({
    id:q.id, prompt:q.prompt||q.text||'', passage:q.passage||'', difficulty:q.difficulty||null
  }))
})`, context);

const norm = text => text.toLocaleLowerCase('tr-TR').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const tokens = text => new Set(text.split(' ').filter(Boolean));
const examByQuestion = new Map(snapshot.exams.flatMap(exam => exam.ids.map(id => [id, exam.id])));
const items = snapshot.items.filter(item => item.prompt).map(item => {
  const passage = norm(item.passage), stem = norm(item.prompt);
  const text = [passage, stem].filter(Boolean).join(' ');
  return { ...item, text, passage, stemTokens: tokens(stem), fullTokens: tokens(text), exam: examByQuestion.get(item.id) };
});

const exact = new Map(), flagged = [];
let pairs = 0;
for (const [index, first] of items.entries()) {
  const group = exact.get(first.text) ?? [];
  group.push(first.id);
  exact.set(first.text, group);
  for (let next = index + 1; next < items.length; next++) {
    pairs++;
    const second = items[next];
    const shared = first.passage && first.passage === second.passage && first.exam && first.exam === second.exam;
    const a = shared ? first.stemTokens : first.fullTokens;
    const b = shared ? second.stemTokens : second.fullTokens;
    const smaller = Math.min(a.size, b.size);
    if (smaller < 5 || smaller / Math.max(a.size, b.size) < 0.75) continue;
    let intersection = 0;
    for (const word of a) if (b.has(word)) intersection++;
    const similarity = intersection / (a.size + b.size - intersection);
    if (similarity >= 0.75) flagged.push({ a: first.id, b: second.id, similarity: +similarity.toFixed(3) });
  }
}
flagged.sort((a, b) => b.similarity - a.similarity);
const report = {
  version: snapshot.version,
  algorithm: 'Türkçe harf normalizasyonu ve Jaccard ≥0,75. Aynı denemedeki ortak pasajlarda soru kökleri, diğer eşleşmelerde pasaj ve kök birlikte karşılaştırılır.',
  total: snapshot.items.length,
  textPrompts: items.length,
  topics: snapshot.topics,
  cards: snapshot.cards,
  pairs,
  exactNormalizedGroups: [...exact.values()].filter(group => group.length > 1),
  flagCount: flagged.length,
  flagged,
  difficultyCounts: snapshot.items.reduce((counts, item) => {
    const label = item.difficulty || 'not-labelled';
    counts[label] = (counts[label] ?? 0) + 1;
    return counts;
  }, {}),
};
const json = JSON.stringify(report, null, 2) + '\n';
if (output) fs.writeFileSync(output, json);
else process.stdout.write(json);

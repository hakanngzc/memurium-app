const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');

let stored = null;
let failWrites = false;
const listeners = new Map();
const error = { textContent: '' };
const app = {
  innerHTML: '',
  addEventListener(type, listener) { listeners.set(type, listener); },
  querySelector() { return null; },
  querySelectorAll() { return []; },
};
const context = vm.createContext({
  assert,
  app,
  document: {
    getElementById(id) {
      if (id === 'app') return app;
      return id === 'err' && app.innerHTML.includes('id="err"') ? error : null;
    },
  },
  window: { scrollTo() {} },
  navigator: { onLine: false },
  localStorage: {
    getItem: () => stored,
    setItem(key, value) {
      if (failWrites) throw new Error('Storage unavailable');
      stored = value;
    },
  },
  setTimeout() {},
  matchMedia: () => ({ matches: true }),
  alert(message) { assert.fail(message); },
  confirm: () => true,
});

const html = fs.readFileSync(process.argv[2] || path.join(__dirname, '..', 'index.html'), 'utf8');
const run = code => vm.runInContext(code, context);
run(html.split('<script>')[1].split('</script>')[0]);

function click(action, value = '') {
  listeners.get('click')({
    target: { closest: () => ({ dataset: { a: action, v: value } }) },
  });
}

run(`
  s = { ...fresh(), first: 'A', last: 'B', level: 'Lisans', skill: 'Orta', done: true, started: true, step: 6 };
  const firstCard = readyCards()[0];
  assert.equal(rateCard(firstCard.id, 'unknown'), true);
  cardStatus = 'unknown';
`);
click('cardsStart');
assert.match(app.innerHTML, /1 \/ 1/);
assert.match(app.innerHTML, /Cevabı göster/);
run('assert.ok(app.innerHTML.includes(esc(firstCard.front)))');
click('cardReveal');
run('assert.ok(app.innerHTML.includes(esc(firstCard.back)))');

const previous = stored;
failWrites = true;
click('cardRate', 'known');
assert.equal(stored, previous);
run(`
  assert.equal(cardRating(firstCard.id), 'unknown');
  assert.equal(cardSession.index, 0);
  assert.equal(cardSession.revealed, true);
  assert.ok(app.innerHTML.includes(esc(firstCard.back)));
`);
assert.match(error.textContent, /kaydedilemedi/i);
assert.match(app.innerHTML, /Biliyorum/);

failWrites = false;
click('cardRate', 'known');
assert.match(app.innerHTML, /Kart çalışması tamamlandı/);
assert.equal(JSON.parse(stored).library.ratings[0].value, 'known');
run(`
  assert.equal(cardRating(firstCard.id), 'known');
  assert.equal(cardSession, null);
  assert.equal(load().library.ratings.length, 1);
  assert.equal(todayQuota(), 0);
  assert.equal(studyStats().xp, 0);
`);
console.log('PASS flashcard rating rollback and retry');

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const html = fs.readFileSync(process.argv[2] ?? path.join(__dirname, '..', 'index.html'), 'utf8');
const script = html.split('<script>')[1].split('</script>')[0];

function open({reduced = false, state = null} = {}) {
  const renders = [];
  const appointments = new Map();
  const delays = [];
  const classes = new Set();
  const document = {documentElement: {dataset: {}}, getElementById: id => id === 'app' ? app : null};
  const heading = {focus: () => { document.activeElement = heading; }};
  const skip = {addEventListener: (event, callback) => { skip[event] = callback; }};
  const splash = {classList: classes, querySelector: selector => selector === '.splash-skip' ? skip : null};
  const app = {
    addEventListener() {},
    get innerHTML() { return renders.at(-1) || ''; },
    set innerHTML(value) { renders.push(value); },
    querySelector(selector) {
      if (selector === '.splash') return this.innerHTML.includes('class="splash"') ? splash : null;
      if (selector === 'h1') return heading;
      return null;
    },
  };
  const context = vm.createContext({
    document,
    window: {scrollTo() {}},
    localStorage: {getItem: () => JSON.stringify(state), setItem() {}},
    navigator: {onLine: false},
    setTimeout(callback, delay) {
      const timer = Symbol();
      delays.push(delay);
      appointments.set(timer, callback);
      return timer;
    },
    clearTimeout(timer) { appointments.delete(timer); },
    matchMedia() { return {matches: reduced}; },
  });
  vm.runInContext(script, context);
  return {
    app, classes, delays, appointments, renders, document, heading, skip,
    advance() {
      const entry = appointments.entries().next().value;
      assert.ok(entry, 'timer is pending');
      appointments.delete(entry[0]);
      entry[1]();
    },
  };
}

const normal = open();
assert.match(normal.app.innerHTML, /Açılışı geç/);
assert.deepEqual(normal.delays, [2200]);
normal.advance();
assert.ok(normal.classes.has('door'));
assert.deepEqual(normal.delays, [2200, 280]);
normal.advance();
assert.match(normal.app.innerHTML, /Memuriyete başla/);
assert.equal(normal.document.activeElement, undefined);

const manual = open();
manual.skip.click();
assert.match(manual.app.innerHTML, /Memuriyete başla/);
assert.equal(manual.appointments.size, 0);
assert.equal(manual.document.activeElement, manual.heading);
assert.equal(manual.heading.tabIndex, -1);

const late = open();
late.advance();
late.skip.click();
assert.match(late.app.innerHTML, /Memuriyete başla/);
assert.equal(late.appointments.size, 0);

const focused = open();
focused.document.activeElement = focused.skip;
focused.advance();
focused.advance();
assert.equal(focused.document.activeElement, focused.heading);

for (const [state, expected] of [
  [null, /Memuriyete başla/],
  [{step: 1, started: true}, /Kaldığın yerden devam et/],
  [{step: 6, started: true, done: true, first: 'Ada', last: 'Kaya', level: 'Lisans', skill: 'Orta'}, /Merhaba, Ada/],
]) {
  const reduced = open({reduced: true, state});
  assert.deepEqual(reduced.renders, []);
  assert.deepEqual(reduced.delays, [0]);
  reduced.advance();
  assert.match(reduced.app.innerHTML, expected);
  assert.equal(reduced.renders.length, 1);
  assert.doesNotMatch(reduced.app.innerHTML, /class="splash"/);
}
console.log('PASS intro timing, skip before and during transition, focus continuity and three reduced-motion start routes');

const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const { mkdtempSync, rmSync, writeFileSync } = require('node:fs');
const { tmpdir } = require('node:os');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const browsers = process.env.CHROME_BIN
  ? [process.env.CHROME_BIN]
  : ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser'];
const chrome = browsers.find(binary => spawnSync(binary, ['--version'], { timeout: 3000 }).status === 0);
assert.ok(chrome, 'Chromium/Chrome is required. Set CHROME_BIN to its executable path.');

const appUrl = pathToFileURL(path.resolve(process.argv[2] ?? path.join(__dirname, '..', 'index.html'))).href;
const scratch = mkdtempSync(path.join(tmpdir(), 'memurium-mobile-'));
const harness = path.join(scratch, 'smoke.html');

// Runs inside Chromium on the actual application, with an isolated browser profile.
async function runMobileSmoke(appUrl) {
  const report = document.getElementById('report');
  const completed = [];
  const tabs = ['Ana sayfa', 'Dersler', 'Denemeler', 'Koç', 'Profil'];

  function verify(condition, message) {
    if (!condition) throw Error(message);
  }
  function click(button, label) {
    verify(button, label + ' düğmesi bulunamadı');
    verify(!button.disabled && button.getClientRects().length > 0, label + ' düğmesi görünür değil');
    button.click();
  }
  function checkOverflow(doc, label) {
    const root = doc.documentElement;
    verify(root.scrollWidth <= root.clientWidth + 1, label + ' yatay taşma ' + root.scrollWidth + ' > ' + root.clientWidth);
    const nav = doc.querySelector('nav.nav');
    if (nav) verify(nav.scrollWidth <= nav.clientWidth + 1, label + ' alt menü taşıyor');
  }
  function loadFrame(width, height) {
    const frame = document.createElement('iframe');
    frame.width = width;
    frame.height = height;
    frame.style.border = '0';
    frame.src = appUrl;
    return new Promise(resolve => {
      frame.addEventListener('load', () => resolve(frame), { once: true });
      document.body.append(frame);
    });
  }

  try {
    for (const [width, height, skip] of [[320, 640, false], [390, 844, true], [740, 390, true]]) {
      const size = width + 'x' + height;
      const frame = await loadFrame(width, height);
      const win = frame.contentWindow;
      const doc = frame.contentDocument;
      verify(doc, size + ' test çerçevesi açılmadı');
      verify(win.innerWidth === width && win.innerHeight === height, size + ' görünüm boyutu yanlış');
      verify(doc.querySelector('.splash .wordmark')?.textContent === 'Memurium', size + ' açılış görünmedi');
      checkOverflow(doc, size + ' açılış');
      if (skip) click(doc.querySelector('.splash-skip'), size + ' açılışı atla');
      else await new Promise(resolve => setTimeout(resolve, 3100));
      verify(!doc.querySelector('.splash') && doc.getElementById('app').textContent.includes('Memuriyete başla'), size + ' karşılama açılmadı');

      // The existing VM covers setup validation. Seed only a completed profile for this viewport check.
      win.eval("s = {...fresh(), first:'Test', last:'Profil', started:true, done:true, tour:true, level:'Lisans', skill:'Orta'}; tab='Ana sayfa'; home();");
      for (const tab of tabs) {
        const buttons = [...doc.querySelectorAll('nav.nav [data-a=tab]')];
        verify(buttons.map(button => button.dataset.v).join('|') === tabs.join('|'), size + ' sekme sırası değişti');
        click(buttons.find(button => button.dataset.v === tab), size + ' ' + tab);
        verify(doc.querySelector('nav.nav [aria-current=page]')?.dataset.v === tab, size + ' ' + tab + ' etkin sekme değil');
        checkOverflow(doc, size + ' ' + tab);
      }

      click(doc.querySelector('nav.nav [data-v=Denemeler]'), size + ' deneme merkezi');
      click(doc.querySelector('button[data-a=examStart][data-v=full043]'), size + ' tam deneme başlangıcı');
      const timer = doc.querySelector('[data-exam-clock]');
      verify(timer?.textContent === '130:00', size + ' deneme 130 dakika ile açılmadı');
      verify(doc.querySelectorAll('button[data-a=examPick]').length === 5, size + ' denemede beş seçenek yok');
      verify(doc.getElementById('app').textContent.includes('Soru 1 / 120'), size + ' tam deneme ilk sorusunda değil');
      checkOverflow(doc, size + ' deneme');
      win.localStorage.clear();
      frame.remove();
      completed.push(size);
    }
    report.dataset.status = 'pass';
    report.textContent = completed.join(', ');
  } catch (error) {
    report.dataset.status = 'fail';
    report.textContent = error.message;
  }
}

try {
  writeFileSync(harness, '<!doctype html><meta charset="utf-8"><pre id="report" data-status="pending"></pre>' +
    '<script>(' + runMobileSmoke.toString() + ')(' + JSON.stringify(appUrl) + ')</script>');
  const result = spawnSync(chrome, [
    '--headless', '--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage', '--disable-background-networking',
    '--allow-file-access-from-files', '--virtual-time-budget=17000',
    '--user-data-dir=' + path.join(scratch, 'profile'), '--dump-dom',
    pathToFileURL(harness).href,
  ], { encoding: 'utf8', timeout: 60_000, maxBuffer: 2 * 1024 * 1024 });
  if (result.error) throw result.error;
  assert.equal(result.status, 0, result.stderr);
  const report = result.stdout.match(/<pre id="report" data-status="([^"]+)">([^<]*)<\/pre>/);
  assert.ok(report, 'Chromium did not produce a smoke-test report');
  assert.equal(report[1], 'pass', report[2] || 'Chromium timed out before tests completed');
  console.log('PASS Chromium mobile smoke at ' + report[2]);
} finally {
  rmSync(scratch, { recursive: true, force: true });
}

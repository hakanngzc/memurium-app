import { readdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = new URL('../', import.meta.url);
const html = process.argv[2] ?? fileURLToPath(new URL('index.html', root));
const tests = readdirSync(new URL('./', import.meta.url))
  .filter(file => file.endsWith('.cjs') && file !== 'mobile-browser.cjs')
  .sort();

let passed = 0;
for (const name of tests) {
  const result = spawnSync(process.execPath, [fileURLToPath(new URL(name, import.meta.url)), html], {
    cwd: root, encoding: 'utf8',
  });
  if (result.status === 0) {
    passed++;
    console.log('PASS ' + name);
  } else {
    console.error('FAIL ' + name);
    if (result.stdout) process.stderr.write(result.stdout);
    if (result.stderr) process.stderr.write(result.stderr);
    if (result.error) console.error(result.error);
  }
}
console.log(passed + '/' + tests.length + ' Node test suites passed');
process.exitCode = tests.length > 0 && passed === tests.length ? 0 : 1;

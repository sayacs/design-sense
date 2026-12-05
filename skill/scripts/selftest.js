// usage: node selftest.js   Runs audit.js on every fixture in ./fixtures and checks that each planted fault is caught.
// Each fixture declares <meta name="audit-expect" content="key key warn:some_text | clean" (underscores stand for spaces)> and <meta name="audit-args" content="w h --flags">.
const { execFileSync } = require('child_process'); const fs = require('fs'), path = require('path'), os = require('os');
const dir = path.join(__dirname, 'fixtures'), tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'audit-')); let failed = 0;
for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.html')).sort()) {
  const html = fs.readFileSync(path.join(dir, f), 'utf8'), meta = n => (html.match(new RegExp(`<meta name="${n}" content="([^"]*)"`)) || [])[1] || '';
  const expect = meta('audit-expect').split(/\s+/).filter(Boolean), extra = meta('audit-args').split(/\s+/).filter(Boolean);
  let out, code = 0;
  try { out = execFileSync('node', [path.join(__dirname, 'audit.js'), path.join(dir, f), path.join(tmp, f), ...extra], { encoding: 'utf8' }); }
  catch (e) { out = e.stdout; code = e.status; }
  if (code === 2 || !out) { console.log(`FAIL ${f}: audit could not run`); failed++; continue; }
  const r = JSON.parse(out), miss = [];
  for (const k of expect) {
    if (k === 'clean') { if (r.warnings.length || r.hardFaults || code) miss.push('expected no warnings, got: ' + r.warnings.join('; ')); }
    else if (k.startsWith('warn:')) { if (!r.warnings.some(w => w.includes(k.slice(5).replace(/_/g, ' ')))) miss.push('no warning containing "' + k.slice(5) + '"'); }
    else if (!r[k] || (Array.isArray(r[k]) && !r[k].length)) miss.push(k + ' not reported');
  }
  console.log(`${miss.length ? 'FAIL' : 'ok  '} ${f}${miss.length ? ': ' + miss.join('; ') : ''}  [exit ${code}; ${r.warnings.join(' | ') || 'no warnings'}]`);
  if (miss.length) failed++;
}
console.log(failed ? `${failed} fixture(s) failed` : 'all fixtures passed'); process.exit(failed ? 1 : 0);

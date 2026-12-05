// Writes src/data/audit.json from the latest real results:
//   - Lighthouse CI:  .lighthouseci/reports/manifest.json  (representative = median run per URL)
//   - axe-core:       test-results/axe/*.json               (written by tests/a11y.spec.ts)
//   - Visual diffs:   test-results/visual/*.json            (written by tests/visual.spec.ts)
// Reports the LOWEST score across audited pages, so the panel never flatters.
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';

const out = { recorded: new Date().toISOString(), lighthouse: null, axe: null, visual: null };

const manifestPath = '.lighthouseci/reports/manifest.json';
if (existsSync(manifestPath)) {
  const runs = JSON.parse(readFileSync(manifestPath, 'utf8')).filter((r) => r.isRepresentativeRun);
  const cats = ['performance', 'accessibility', 'best-practices', 'seo'];
  const min = Object.fromEntries(cats.map((c) => [c, Math.min(...runs.map((r) => r.summary[c]))]));
  const report = JSON.parse(readFileSync(runs[0].jsonPath, 'utf8'));
  out.lighthouse = { ...min, pages: runs.length, formFactor: report.configSettings?.formFactor ?? 'mobile', version: report.lighthouseVersion };
} else console.warn('No Lighthouse CI results: run `npm run lhci` first.');

if (existsSync('test-results/axe')) {
  const files = readdirSync('test-results/axe').filter((f) => f.endsWith('.json'));
  const rows = files.map((f) => JSON.parse(readFileSync(`test-results/axe/${f}`, 'utf8')));
  out.axe = {
    pages: new Set(rows.map((r) => r.page)).size,
    checks: rows.length,
    violations: rows.reduce((n, r) => n + r.violations, 0),
  };
} else console.warn('No axe results: run `npm run test:e2e` first.');

if (existsSync('test-results/visual')) {
  // One file per snapshot that matched its baseline (written by tests/visual.spec.ts).
  const rows = readdirSync('test-results/visual').filter((f) => f.endsWith('.json'))
    .map((f) => JSON.parse(readFileSync(`test-results/visual/${f}`, 'utf8')));
  let failed = 0;
  if (existsSync('test-results/results.json')) {
    const res = JSON.parse(readFileSync('test-results/results.json', 'utf8'));
    failed = (res.stats?.unexpected ?? 0);
  }
  out.visual = {
    widths: [...new Set(rows.map((r) => r.width))].sort((a, b) => a - b),
    snapshots: rows.length,
    passed: failed === 0,
  };
} else console.warn('No visual-diff results: run `npm run test:e2e` first.');

if (out.lighthouse && Object.values(out.lighthouse).some((v) => typeof v === 'number' && v < 0.95 && v <= 1)) {
  console.warn('Warning: a Lighthouse category is below 0.95.');
}
if (out.axe?.violations) console.warn(`Warning: ${out.axe.violations} axe violations recorded.`);
if (out.visual && !out.visual.passed) console.warn('Warning: visual diffs did not all pass.');

writeFileSync('src/data/audit.json', JSON.stringify(out, null, 2) + '\n');
console.log(JSON.stringify(out, null, 2));

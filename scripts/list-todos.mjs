// Lists every TODO placeholder Ashar still has to fill in (seeded content + source).
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const roots = ['src', 'studio/schemaTypes'];
const hits = [];
const walk = (p) => {
  if (statSync(p).isDirectory()) return readdirSync(p).forEach((f) => walk(join(p, f)));
  if (!/\.(mjs|ts|astro|md|json)$/.test(p)) return;
  readFileSync(p, 'utf8').split('\n').forEach((line, i) => {
    if (/TODO/.test(line) && !/startsWith\('TODO'\)|isTodo|showTodos|TODO placeholders?|"TODO"/.test(line)) hits.push(`${p}:${i + 1}  ${line.trim()}`);
  });
};
roots.forEach((r) => { try { walk(r); } catch {} });
console.log(hits.length ? hits.join('\n') : 'No TODOs left.');
console.log(`\n${hits.length} TODO(s).`);

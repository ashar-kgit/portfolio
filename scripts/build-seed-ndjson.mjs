// Converts the seeded content into NDJSON for `sanity dataset import`.
// Usage: npm run seed:ndjson  ->  studio/seed/seed.ndjson
//        cd studio && npx sanity dataset import seed/seed.ndjson production
import { mkdirSync, writeFileSync } from 'node:fs';
import { caseStudies, experience, results, siteSettings, skills } from '../src/content/seed.mjs';

const docs = [
  { ...siteSettings, skills: skills.map((s, i) => ({ _key: `g${i}`, _type: 'skillGroup', ...s })) },
  ...experience,
  ...caseStudies,
  ...results,
];
mkdirSync('studio/seed', { recursive: true });
writeFileSync('studio/seed/seed.ndjson', docs.map((d) => JSON.stringify(d)).join('\n') + '\n');
console.log(`Wrote ${docs.length} documents to studio/seed/seed.ndjson`);

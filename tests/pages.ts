import { caseStudies } from '../src/content/seed.mjs';

/** Every route in the static build. Keep in sync with src/pages. */
export const pages: { name: string; path: string }[] = [
  { name: 'home', path: '/' },
  ...(caseStudies as { slug: { current: string } }[]).map((c) => ({
    name: `work-${c.slug.current}`,
    path: `/work/${c.slug.current}/`,
  })),
  { name: '404', path: '/404/' },
];

/** Local preview: wait for network idle. Live site over the internet: 'load' is enough (fonts are awaited separately). */
export const WAIT_UNTIL: 'load' | 'networkidle' = process.env.BASE_URL ? 'load' : 'networkidle';

/** Freeze time so the "now" marker and DST offsets are identical on every run. */
export const FIXED_NOW = new Date('2026-01-15T06:30:00Z');

import { existsSync, statSync } from 'node:fs';
import { createClient, type SanityClient } from '@sanity/client';
import * as seed from '../content/seed.mjs';
import type { CaseStudy, Experience, ResultEntry, SiteSettings, SkillGroup } from './types';

const projectId = import.meta.env.SANITY_PROJECT_ID as string | undefined;
const dataset = (import.meta.env.SANITY_DATASET as string | undefined) || 'production';
const token = import.meta.env.SANITY_API_READ_TOKEN as string | undefined;

/** Content source: Sanity when a project is configured, otherwise the seeded files. */
export const contentSource: 'sanity' | 'seed' = projectId ? 'sanity' : 'seed';

let client: SanityClient | undefined;
function sanity(): SanityClient {
  client ??= createClient({ projectId, dataset, token, apiVersion: '2026-01-01', useCdn: !token, perspective: 'published' });
  return client;
}

const caseFields = `_id, order, slug, title, sector, region, kind, role, stack, summary, pipeline,
  problem, approach, decisions, verification, outcome, metrics, links, headline, figures, shortTitle, shortSummary`;

let cache: Promise<{ settings: SiteSettings; cases: CaseStudy[]; experience: Experience[]; skills: SkillGroup[]; results: ResultEntry[] }> | undefined;

export function getContent() {
  cache ??= (async () => {
    if (contentSource === 'seed') {
      return {
        settings: seed.siteSettings as SiteSettings,
        cases: [...(seed.caseStudies as CaseStudy[])].sort((a, b) => a.order - b.order),
        experience: [...(seed.experience as Experience[])].sort((a, b) => a.order - b.order),
        skills: seed.skills as SkillGroup[],
        results: [...(seed.results as ResultEntry[])].sort((a, b) => a.order - b.order),
      };
    }
    const data = await sanity().fetch(`{
      "settings": *[_id == "siteSettings"][0],
      "cases": *[_type == "caseStudy"] | order(order asc) { ${caseFields} },
      "experience": *[_type == "experience"] | order(order asc),
      "skills": *[_id == "siteSettings"][0].skills,
      "results": *[_type == "result"] | order(order asc)
    }`);
    return {
      settings: { ...(seed.siteSettings as SiteSettings), ...data.settings },
      cases: data.cases,
      experience: data.experience,
      skills: data.skills?.length ? data.skills : (seed.skills as SkillGroup[]),
      results: data.results,
    };
  })();
  return cache;
}

/** TODO placeholders are visible in `astro dev` (or with SHOW_TODOS=1), hidden in production builds. */
export const showTodos = import.meta.env.DEV || Boolean(import.meta.env.SHOW_TODOS);
export const isTodo = (v: unknown) => typeof v === 'string' && v.trim().toUpperCase().startsWith('TODO');

/** True when the CV can actually be downloaded: an external URL, or a file present in /public. */
export function hasCv(cvUrl: string | undefined): cvUrl is string {
  if (!cvUrl) return false;
  if (/^https?:\/\//.test(cvUrl)) return true;
  return existsSync(new URL(`../../public${cvUrl}`, import.meta.url)) || existsSync(`public${cvUrl}`);
}

/** Human-readable size of the CV file, e.g. "71 KB" (empty for external URLs). */
export function cvSize(cvUrl: string): string {
  try {
    const kb = Math.round(statSync(`public${cvUrl}`).size / 1024);
    return `${kb} KB`;
  } catch {
    return '';
  }
}

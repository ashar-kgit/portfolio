# Ashar Khan · Portfolio

**Live:** https://ashardev.vercel.app

Personal portfolio for front-end / agentic development roles. Built to prove the skills it describes:

- **Astro 7** static site with no client framework, self-hosted subset fonts and a few small inline scripts.
- **Sanity CMS** content model (case studies with Portable Text bodies, experience, site settings) in [`studio/`](studio/).
- **Quality gates** that run locally and in GitHub Actions:
  - **Playwright visual diffs** at 375 / 768 / 1280 px for every page
  - **axe-core** (WCAG 2.0–2.2 A/AA, 4.5:1 contrast) on every page at every width
  - **Lighthouse CI** asserting **≥ 95** in performance, accessibility, best practices and SEO
  - Content guards: exact hero headline, contact links, CV buttons in the header/hero/band download a real PDF, GroundAI named, no `TODO` leaks, no client/agency names

Case studies are **anonymised** (sector + region only, no client names, logos or screenshots) and use only facts from Ashar's CV and his own case-study write-ups. Faults, open questions and "needs work" notes stay off the site, and the two travel clients are never linked to each other.

---

## Quick start

```bash
npm install
npx playwright install chromium   # first time only
npm run dev                        # http://localhost:4321  (TODO placeholders visible)
npm run build && npm run preview   # http://localhost:4322  (production build, TODOs hidden)
```

Node 22.12+ (tested on Node 24).

## Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Astro dev server on :4321 |
| `npm run build` | Static build to `dist/` |
| `npm run check` | `astro check` (types + Astro diagnostics) |
| `npm run test:e2e` | Playwright: visual diffs + axe + content guards, 3 widths (starts `astro preview` itself, needs a build) |
| `npm run test:visual:update` | Re-record visual baselines after an intentional design change |
| `npm run lhci` | Lighthouse CI against `dist/`, 3 pages × 3 runs, fails under 95 |
| `npm run audit:record` | Writes the real Lighthouse/axe/visual results into `src/data/audit.json` (the "This site, audited" panel) |
| `npm run verify` | All of the above in order |
| `npm run todos` | Lists every TODO Ashar still has to fill in |
| `npm run seed:ndjson` | Exports the seeded content to `studio/seed/seed.ndjson` for Sanity import |

### Updating the audit panel

The numbers on the home page are never typed by hand. After a design or content change:

```bash
npm run verify             # check, build, Playwright, Lighthouse CI, then audit:record
npm run build              # rebuild so the panel shows the new numbers
npm run test:visual:update # the panel changed, so refresh the baselines
npm run test:e2e           # confirm everything is green
```

## Project structure

```
src/
  content/seed.mjs        Seeded content (same shape as the Sanity documents)
  lib/content.ts          Loads from Sanity if SANITY_PROJECT_ID is set, else from the seed
  components/             Hero, Overlap (time-zone chart), WorkList, Method, AuditPanel, Contact
  pages/                  index, work/[slug], 404
  data/audit.json         Written by scripts/record-audit.mjs
studio/                   Sanity Studio (schemas, desk structure, seed NDJSON)
tests/                    Playwright specs + per-platform visual baselines in __screenshots__/
scripts/                  record-audit, list-todos, build-seed-ndjson
lighthouserc.cjs          Lighthouse CI config and 0.95 assertions
.github/workflows/        quality-gates.yml
public/cv/                Downloadable CV (PDF); buttons in the header, hero, a band and contact
```

## Design

Black with royal-navy light (`#00227C`), a lime accent (`#D7F75B`) and white text. Tokens are in `src/styles/global.css`; fonts are Bricolage Grotesque, Onest and Martian Mono.

- `MacroPad.astro`: the 3D key pad in the hero (CSS 3D, a little script for tilt, key clicks synthesised with Web Audio, sound toggle). Letter shortcuts work only while the pad has focus.
- `Figure.astro` and `Results.astro`: charts are static HTML and CSS. Every value is real text. Figures with `ga: true` come from GA4 / Search Console and must be shown with the "not the build alone" caveat (a test checks this).
- Motion (marquee, reveals, counters, tilt) is off under `prefers-reduced-motion`; hover glows, it never lifts.

## Content: seed or Sanity

The site builds from **`src/content/seed.mjs`** until a Sanity project exists. Once it does, set `SANITY_PROJECT_ID` (and `SANITY_DATASET`) and the build reads from Sanity with GROQ instead. Both paths produce the same shapes (`src/lib/types.ts`).

### Setting up Sanity (needs Ashar's Sanity account)

1. Create the project (free plan is enough):
   ```bash
   cd studio
   npm install
   npx sanity login
   npx sanity projects create "ashar-portfolio"   # or create it at sanity.io/manage
   ```
2. Put the project ID in `studio/.env`:
   ```
   SANITY_STUDIO_PROJECT_ID=<id>
   SANITY_STUDIO_DATASET=production
   ```
3. Import the seeded content: `cd .. && npm run seed:ndjson && cd studio && npm run import-seed`
4. Run the studio locally with `npm run dev` (http://localhost:3333), or host it with `npm run deploy` (`<name>.sanity.studio`).
5. In the root `.env` (and in Vercel), set `SANITY_PROJECT_ID` / `SANITY_DATASET`. The dataset is public-read by default; if you make it private, add `SANITY_API_READ_TOKEN`.
6. To rebuild the site when content is published: create a **Deploy Hook** in Vercel (Settings → Git → Deploy Hooks) and add it as a Sanity webhook (sanity.io/manage → API → Webhooks, trigger on create/update/delete).

Studio guardrails: case-study titles, sectors and summaries reject known de-anonymising words, and metric values starting with `TODO` are hidden on the live site.

## Deployment (Vercel)

Live at **https://ashardev.vercel.app** (Vercel project `ashar-khan`, team `elvasync-projects`). `ashar-dev.app` is also attached to the project but is **not registered** yet, so it won't resolve until the domain is bought; `SITE_URL` is set in Vercel to `https://ashardev.vercel.app` so canonical links and the sitemap never point at the dead domain. After buying `ashar-dev.app`, change `SITE_URL` to it and redeploy. The project is connected to `ashar-kgit/portfolio`, so pushes to `main` deploy to production and other branches get preview URLs. Framework, build command and `dist` output come from `vercel.json`, which also sets long-lived font caching and basic security headers.

- **Canonical URL / sitemap:** taken from `SITE_URL` if set, otherwise from Vercel's `VERCEL_PROJECT_PRODUCTION_URL`, so they already point at the live URL. Set `SITE_URL` in Vercel if a custom domain is added.
- **Sanity (later):** add `SANITY_PROJECT_ID` and `SANITY_DATASET` to the project's environment variables; until then the build uses the seeded content.
- **Custom domain (optional):** Vercel → project → Settings → Domains, then set `SITE_URL` to it.
- **If a push doesn't trigger a build**, start one from the Vercel dashboard (Deployments → Redeploy) or `vercel deploy --prod` from a clean checkout.

### Checking the live site

```bash
npm run test:live                       # axe + content guards against the live URL (BASE_URL overrides it)
BASE_URL=https://<preview-url> npx playwright test tests/a11y.spec.ts tests/content.spec.ts
```

Visual diffs are not run against live (baselines are per-platform local/CI renders).

## CI (GitHub Actions)

`.github/workflows/quality-gates.yml` runs on pushes to `main`/`staging`, on pull requests, and manually:

- **build**: `astro check` + build, uploads `dist`
- **playwright**: visual diffs + axe + content guards at 3 widths; HTML report uploaded as an artifact
- **lighthouse**: Lighthouse CI with the 0.95 assertions; reports uploaded as an artifact

**First run:** visual baselines are per platform (`*-win32.png` from local runs, `*-linux.png` for CI). After the first push, run the workflow once by hand with **update_snapshots = true** (Actions → Quality gates → Run workflow). It records the Linux baselines and commits them back to the branch. Later runs compare against them. Re-run it the same way after intentional design changes.

## What Ashar still needs to supply

Run `npm run todos` for the live list. Currently:

- **Case study metrics** (hidden on the live site until filled): documents migrated, Lighthouse before/after, URLs preserved/redirected (travel migration); pages/variants shipped and any shareable test result (landing pages); the human review step and any measured time saved (Meta Ads Creative Studio).
- **GroundAI**: named (Ashar confirmed 2026-12-05). The experience entry reads "GroundAI (Gro)" with the #2 Product of the Day launch; `showGroundAI` is `true` in the seed and should be switched on in Sanity after the import. A content test checks it stays named.
- **CV PDF**: published at `public/cv/Ashar_Khan_CV.pdf` (Ashar's go-ahead, 6 Dec 2026). It includes his phone number and names his employer, so it is public in this repo and on the site. To change it, replace the file and push; to take it down, delete the file (the CV buttons disappear on their own) and, since git keeps history, ask for a history rewrite if the old PDF must be purged.
- **Anonymisation guard terms**: client/agency names are never committed. Locally they live in the untracked `.anon-banned.txt` (one per line); in CI add a repo secret `ANON_BANNED_TERMS` (comma-separated), otherwise that one test is skipped there. For the Studio, put them in `SANITY_STUDIO_BANNED_TERMS` in `studio/.env`.

## Verification evidence (5 Dec 2026)

| Gate | Result |
| --- | --- |
| Local `astro check` | 0 errors, 0 warnings, 0 hints |
| Playwright | 41 passed (18 visual snapshots, 18 axe runs, 5 content guards; 10 skipped = guards run on desktop only) |
| axe-core | 0 violations on 6 pages × 3 widths |
| Lighthouse CI (mobile) | 100 / 100 / 100 / 100 on `/`, `/work/travel-wordpress-to-astro-sanity/`, `/work/this-portfolio/` (median of 3 runs each) |
| Sanity Studio | `sanity schema validate`: 0 errors, 0 warnings; `sanity build` succeeds |
| GitHub Actions (Linux) | build, Playwright (40 passed against Linux baselines) and Lighthouse CI all green |
| Live site, Lighthouse (mobile, from India) | `/` 96 / 100 / 100 / 100 · travel case 100 × 4 · this-portfolio 99 / 100 / 100 / 100 |
| Live site, axe + content guards | 23 passed, 0 axe violations on 6 pages × 3 widths |
| Guards mutation-tested | lowering `--ink-soft` contrast fails axe; any CSS change fails the visual diff; a `SHOW_TODOS=1` build fails the TODO guard; turning `showGroundAI` off fails the GroundAI guard |

## Licences

Fonts: Archivo, Newsreader and Martian Mono, SIL Open Font License 1.1 (see `public/fonts/LICENSE.md`).

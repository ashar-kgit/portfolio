// Seeded content. Same shape as the Sanity documents in /studio/schemaTypes.
// Used when SANITY_PROJECT_ID is not set, and converted to NDJSON by
// `npm run seed:ndjson` so it can be imported into a fresh Sanity dataset.
//
// RULES for anything written here:
//   - Facts only from Ashar's CV. Never invent metrics.
//   - Clients are anonymised to sector + region. No names, logos or screenshots.
//   - Anything Ashar must supply is a string starting with "TODO".

let k = 0;
const key = () => `k${(k++).toString(36)}`;

/** Build a Portable Text block. `text` may contain **bold** and `code` spans. */
function block(text, style = 'normal', listItem) {
  const children = [];
  const re = /(\*\*[^*]+\*\*|`[^`]+`)/g;
  let last = 0;
  for (const m of text.matchAll(re)) {
    if (m.index > last) children.push({ _type: 'span', _key: key(), text: text.slice(last, m.index), marks: [] });
    const raw = m[0];
    const mark = raw.startsWith('**') ? 'strong' : 'code';
    children.push({ _type: 'span', _key: key(), text: raw.replace(/^\*\*|\*\*$|^`|`$/g, ''), marks: [mark] });
    last = m.index + raw.length;
  }
  if (last < text.length) children.push({ _type: 'span', _key: key(), text: text.slice(last), marks: [] });
  const b = { _type: 'block', _key: key(), style, markDefs: [], children };
  if (listItem) Object.assign(b, { listItem, level: 1 });
  return b;
}
const p = (t) => block(t);
const li = (t) => block(t, 'normal', 'bullet');
const pt = (...items) => items.flat();

export const siteSettings = {
  _id: 'siteSettings',
  _type: 'siteSettings',
  name: 'Ashar Khan',
  headline: 'Front-End Developer | Astro, React & Next.js | Sanity CMS | Agentic Development',
  intro:
    'Fast, accessible websites for growing businesses, built with strategy and best practices and proven after launch.',
  location: 'India (IST, UTC+05:30)',
  overlap: ['UK', 'UAE', 'EU', 'AU'],
  availability: 'Open to full-time or contract (B2B or EOR)',
  email: 'heyitsashar@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ashar-elvasync',
  github: 'https://github.com/ashar-kgit',
  cvUrl: '/cv/Ashar_Khan_CV.pdf',
  // Ashar confirmed naming GroundAI on 2026-12-05.
  showGroundAI: true,
  yearsFrontEnd: '3+',
  yearsDesign: '7+',
};

export const experience = [
  {
    _id: 'exp-agency',
    _type: 'experience',
    order: 1,
    period: 'May 2025 – now',
    role: 'Project Manager, Front-End Development & Web Delivery',
    org: 'UK digital marketing agency',
    mode: 'Full-time, remote',
    summary:
      '11 custom-coded client sites, WordPress migrations and delivery end to end.',
  },
  {
    _id: 'exp-ai-saas',
    _type: 'experience',
    order: 2,
    period: 'Mar 2025 – Jul 2026',
    role: 'Product & Brand Developer',
    org: 'AI SaaS startup',
    orgConfirmedName: 'GroundAI (Gro)',
    mode: 'Contract, remote',
    summary:
      'Design lead on a launch ranked #2 Product of the Day on Product Hunt.',
  },
  {
    _id: 'exp-earlier',
    _type: 'experience',
    order: 3,
    period: '2019 – 2024',
    role: 'Design, UX and creative direction',
    org: 'Agencies and in-house teams',
    mode: 'India and remote',
    summary:
      'Design, UX and creative direction across 17 B2B websites and 15+ campaigns.',
  },
];

export const skills = [
  { group: 'Front-end', items: ['Astro', 'React', 'Next.js', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Component architecture', 'Responsive design', 'Core Web Vitals', 'WCAG accessibility', 'Technical SEO'] },
  { group: 'CMS & content', items: ['Sanity CMS', 'Content modelling', 'Portable Text', 'WordPress → Astro migration', 'WordPress REST API'] },
  { group: 'Agentic development', items: ['Claude Code', 'Cursor', 'Claude API', 'MCP integrations', 'Plan-first agent workflows', 'Custom agent skills', 'Playwright', 'axe-core', 'Lighthouse'] },
  { group: 'Ship & design', items: ['Git & GitHub PRs', 'CI/CD (GitHub Actions)', 'Netlify', 'Vercel', 'Design systems', 'Design tokens', 'Landing page & CRO design'] },
];

export const caseStudies = [
  {
    _id: 'case-travel-migration',
    _type: 'caseStudy',
    order: 1,
    slug: { _type: 'slug', current: 'travel-wordpress-to-astro-sanity' },
    title: "A 21+ year travel business moved off WordPress with rankings intact",
    shortTitle: 'A travel platform, off WordPress',
    shortSummary: 'A booking platform replaced WordPress, and a record sales month followed.',
    sector: "Adventure travel operator, 21+ years",
    region: 'UK',
    kind: "Migration + booking platform",
    role: "Build direction, review and verification",
    stack: ['Astro (SSR)', 'Sanity CMS', 'Netlify', 'Tailwind v4', 'Stripe', 'PayPal', 'Supabase'],
    summary: "WordPress to a custom server-rendered site with a self-service CMS and online deposits. Rankings and URL parity held, and within three months the business had a record sales month, in its off season.",
    pipeline: ['Scaffold', 'Catalogue + CMS model', 'Booking + payments', 'SEO + redirects', 'Feature build-out'],
    problem: pt(
      p("A long-running business was on WordPress that the team couldn't edit without outside help, with no online booking. Organic search was the main channel and bookings and enquiries are the revenue, so URL changes or a broken funnel threatened traffic and leads directly. The goal: a platform the non-technical team runs alone."),
      li("**URL parity.** Old WordPress routes had to be preserved exactly, because rankings were keyed to them. That needed an editor-managed redirect layer and a custom server-rendered sitemap."),
      li("**Lead integrity.** A field must thread from booking to payment to email to CRM."),
      li("**Self-service.** The team adds tours, pricing, departures and landing pages themselves."),
      li("**Server-validated payments** in 5 currencies."),
    ),
    approach: pt(
      p("Phased, with a review stop at each step: scaffold, catalogue and CMS model, booking and payments, SEO and redirects, then feature build-out including the blog and reviews."),
      li("One branch per change: review on a dev build, then verify on the Netlify deploy preview before merge."),
      li("Client-facing copy held for sign-off."),
      li("AI-assisted: the agent drafted schema, components and API routes on a branch. I owned review: I read every diff, confirmed each change was actually in the commit, and checked symptoms firsthand before shipping."),
    ),
    decisions: pt(
      li("**Deposit re-fetched server-side,** so a tampered client price can't be charged."),
      li("**Curation by CMS references, not \"featured\" flags.** Editors control it, with no deploys."),
      li("**Suspended destinations stay live as placeholders,** not 404s or 301s, to protect inbound SEO and breadcrumbs."),
    ),
    verification: pt(
      li("Every change verified on the deploy preview against a zero-error bar. The preview was the source of truth, because islands and the Studio don't fully hydrate in local dev."),
      li("Live Lighthouse, mobile home page: accessibility 93, best practices 100, SEO 100."),
    ),
    outcome: pt(
      p("The site is live with its **search rankings and URL parity held**: 9 content types, a deposit checkout in 5 currencies, editor-managed redirects, a custom sitemap and structured data across surfaces. The team can now manage content and take deposits with no developer or agency."),
      p("Within three months of the relaunch the business had a **record sales month**, and it came in what is normally an off-season month."),
    ),
    metrics: [],
    headline: { value: '+97%', label: 'organic search clicks' },
    figures: [
      { _key: 'f1', kind: 'compare', label: 'Organic search clicks', display: '+97%', from: 100, to: 197, fromLabel: 'Nov 2025', toLabel: 'Nov 2026', indexed: true, ga: true },
      { _key: 'f2', kind: 'compare', label: 'Sessions', display: '+76%', from: 100, to: 176, fromLabel: 'Nov 2025', toLabel: 'Nov 2026', indexed: true, ga: true },
      { _key: 'f3', kind: 'position', label: 'Average Google position', display: '9.7 → 7.6', from: 9.7, to: 7.6, period: 'Nov 2025 → Nov 2026', note: '2.1 places better (calculated)', ga: true },
      { _key: 'f4', kind: 'ring', label: 'Lighthouse accessibility', display: '93', value: 93, max: 100, note: 'Live mobile home page' },
      { _key: 'f5', kind: 'ring', label: 'Lighthouse best practices', display: '100', value: 100, max: 100, note: 'Live mobile home page' },
      { _key: 'f6', kind: 'ring', label: 'Lighthouse SEO', display: '100', value: 100, max: 100, note: 'Live mobile home page' },
      { _key: 'f7', kind: 'stat', label: 'Sales month, within 3 months of relaunch', display: 'Record', note: 'In the off season' },
      { _key: 'f8', kind: 'stat', label: 'Pull requests shipped', display: '95', note: 'Over about 8.5 months' },
    ],
    links: [
      { _key: 'l1', label: 'wp-to-astro-sanity: WordPress to Sanity migration and redirect parity', url: 'https://github.com/ashar-kgit/wp-to-astro-sanity' },
    ],
  },
  {
    _id: 'case-tour-replatform',
    _type: 'caseStudy',
    order: 2,
    slug: { _type: 'slug', current: 'uk-tour-operator-replatform' },
    title: "WordPress to Astro migration at 100% redirect parity",
    shortTitle: 'WordPress to Astro, 100% parity',
    shortSummary: 'Full parity at cutover, with all 23 redirect rules verified.',
    sector: "Specialist tour operator",
    region: 'UK',
    kind: 'Replatform',
    role: "Architecture, phase plan, review gates, client sign-offs",
    stack: ['Astro', 'Sanity CMS', 'Netlify', 'Netlify Forms', 'Make', 'ffmpeg'],
    summary: "Replatformed from WordPress to Astro on a headless CMS with a clean DNS cutover. All redirect rules verified, and the client now runs inventory, pricing and lead policy without a developer.",
    pipeline: ['Parity first', 'Six build phases', 'Two client reviews', 'Preview evidence', 'DNS cutover'],
    problem: pt(
      p("A multi-year WordPress build with a Yoast-tuned SEO footprint across about 100 indexed URLs, a live booking funnel feeding the sales pipeline through a third-party automation, and a content model of tours, blog, press and dossiers. Rankings, lead flow and booking continuity were all at stake."),
      li("**Indexed archives.** Half the URLs were non-page archives (author, paginated category, date) still carrying equity, each needing an individual decision."),
      li("**A live enquiry funnel that could not drop a lead.** The form was wired to an automation keyed on field names, so its shape could not change."),
    ),
    approach: pt(
      p("**Parity-first was the gating rule:** every signal the live site had earned was reproduced before the redesign touched it."),
      li("Phased delivery, one pull request per phase: ship to dev, review, one commit per round, push only on approval."),
      li("Deviations logged in the repo with the verbatim brief. A written checklist gated the DNS cut."),
      li("Content-ops tooling for tour withdrawal with a 301, price and deposit updates, and lead-notification policy."),
      li("AI-assisted: a coding agent wrote the implementation under my architectural direction. I owned the parity frame, the phase plan, every review, every client-facing call and every logged deviation."),
    ),
    decisions: pt(
      li("**Verify on the deploy preview, not dev.** Dev doesn't process Netlify redirects, run Netlify forms or route through the production CDN, so parity claims were held to preview evidence."),
      li("**Consolidate archives with 301s rather than porting them.** WordPress generated them structurally; consolidation preserved equity and reduced surface."),
      li("**Accept partial-decoupling bridges** where full decoupling would have slipped the timeline, on one condition: no reintroduced dependency on the old host."),
    ),
    verification: pt(
      li("Pre-cutover parity sweep on the deploy preview, with **23/23 redirect rules verified**."),
      li("Enquiry funnel verified end to end against the live third-party automation before the cut."),
      li("Pre-launch Lighthouse: home LCP 284 ms, tour page LCP 288 ms, CLS under 0.01, page shell under 280 KB."),
    ),
    outcome: pt(
      p("**Clean DNS cutover.** Every indexed URL was mapped to a direct port, a 301 or a canonical consolidation, and the legacy image host was closed in favour of the CMS's CDN."),
      p("The client runs inventory, pricing and lead-policy changes without a developer."),
    ),
    metrics: [],
    headline: { value: '23/23', label: 'redirect rules verified' },
    figures: [
      { _key: 'f1', kind: 'ring', label: 'Redirect rules verified', display: '23/23', value: 23, max: 23, note: 'Pre-cutover parity sweep' },
      { _key: 'f2', kind: 'limit', label: 'Home page LCP', display: '284 ms', value: 284, limit: 2500, limitLabel: '2.5 s "good" limit', note: 'Pre-launch Lighthouse' },
      { _key: 'f3', kind: 'limit', label: 'Tour page LCP', display: '288 ms', value: 288, limit: 2500, limitLabel: '2.5 s "good" limit', note: 'Pre-launch Lighthouse' },
      { _key: 'f4', kind: 'limit', label: 'Cumulative layout shift', display: '< 0.01', value: 0.01, limit: 0.1, limitLabel: '0.1 "good" limit', note: 'Pre-launch Lighthouse' },
      { _key: 'f5', kind: 'stat', label: 'Scaffold to DNS cutover', display: '~9 wk', note: 'Six build phases' },
    ],
    links: [
      { _key: 'l1', label: 'wp-to-astro-sanity: WordPress to Sanity migration and redirect parity', url: 'https://github.com/ashar-kgit/wp-to-astro-sanity' },
    ],
  },
  {
    _id: 'case-psychology-rebuild',
    _type: 'caseStudy',
    order: 3,
    slug: { _type: 'slug', current: 'psychology-practice-rebuild' },
    title: "A multi-location psychology practice, rebuilt for regional search",
    shortTitle: 'A practice rebuilt for search',
    shortSummary: 'Rebuilt for regional search, with resilient enquiry delivery.',
    sector: "Private psychology practice",
    region: 'UK',
    kind: "Rebuild + SEO/CRO",
    role: "Rebuild, SEO/CRO and verification",
    stack: ['Astro 5 (SSR)', 'Sanity CMS', 'Netlify Forms', 'Netlify Functions', 'Resend', 'GTM', 'GA4'],
    summary: "A full WordPress to Astro + Sanity rebuild with SEO and CRO repositioning, from single-town visibility to regional positioning, with resilient enquiry delivery.",
    pipeline: ['Data model', 'Instant publish', 'Enquiry pipeline', 'CRO + consent', 'SEO + redirects', 'Security', 'Layout rollout'],
    problem: pt(
      p("A legacy WordPress site of a few hundred pages, ranking almost only for a single town. Content had no relationships, most location pages were empty and there were no location-by-service pages."),
      li("**Existing equity.** A commercial term already ranked on page one on a verbose legacy URL, so a careless migration put it at risk."),
      li("**Enquiries.** A lost therapy enquiry is unrecoverable."),
    ),
    approach: pt(
      p("Phased and gated:"),
      li("Proved the data model with journey demos first."),
      li("Server-side rendering so edits publish instantly."),
      li("New layout behind a feature flag, off by default, piloted on one page per template."),
      li("Mock-first for navigation and UI, with an explicit go-ahead per commit."),
      li("Agents authored the pull requests, and the durable rules lived in each PR description."),
    ),
    decisions: pt(
      li("**CMS-managed redirects compiled at build:** real 301s, not JavaScript."),
      li("**Save-first enquiry outbox:** save, respond immediately, then deliver in the background with retries. Nothing is rejected; suspect entries are quarantined, never dropped."),
      li("**Analytics-only consent:** Consent Mode v2 denied by default, a self-built banner and no ad pixels."),
    ),
    verification: pt(
      li("Each review cycle ran **85 automated checks**, a page-by-page pass and redirect tests against the live site and CMS, not against task sheets."),
      li("Redirects checked against live slugs, and a probe confirmed the enquiry endpoint after each deploy."),
    ),
    outcome: pt(
      p("Regional positioning, a structured-data and SEO foundation, and resilient enquiry delivery."),
      p("The clinic map now renders about 0.8 s after it scrolls into view, instead of waiting for the whole page to load."),
    ),
    metrics: [],
    headline: { value: '+150%', label: 'enquiry forms a month' },
    figures: [
      { _key: 'f1', kind: 'compare', label: 'Tracked form completions a month', display: '+150%', from: 10, to: 25, fromLabel: 'Aug 2026', toLabel: 'Nov 2026', note: '2.5× (calculated)', ga: true },
      { _key: 'f2', kind: 'compare', label: 'Search impressions', display: '3.8×', from: 100, to: 380, fromLabel: 'Jun 2026', toLabel: 'Nov 2026', indexed: true, ga: true },
      { _key: 'f3', kind: 'range', label: 'Average Google position, every month', display: 'Top 10', from: 5.4, to: 9.0, period: 'Mar → Nov 2026', note: 'Monthly range 5.4 to 9.0', ga: true },
      { _key: 'f4', kind: 'stat', label: 'Automated checks per review cycle', display: '85' },
      { _key: 'f5', kind: 'stat', label: 'Pull requests shipped', display: '71' },
    ],
    links: [
      { _key: 'l1', label: 'wp-to-astro-sanity: WordPress to Sanity migration and redirect parity', url: 'https://github.com/ashar-kgit/wp-to-astro-sanity' },
    ],
  },
  {
    _id: 'case-mortgage-leadgen',
    _type: 'caseStudy',
    order: 4,
    slug: { _type: 'slug', current: 'mortgage-broker-lead-generation' },
    title: "Lead generation for a regulated mortgage broker",
    shortTitle: 'Lead generation, compliance first',
    shortSummary: 'A regulated lead-gen site, with old URLs preserved.',
    sector: "FCA-regulated mortgage broker",
    region: 'UK',
    kind: "Lead-gen site + compliance",
    role: "Build, compliance rounds and lead delivery",
    stack: ['Astro (SSR)', 'Sanity CMS', 'Netlify', 'Netlify Forms', 'Cloudflare', 'JavaScript'],
    summary: "An Astro + Sanity lead-gen site for paid search, replacing an older WordPress site with URLs preserved. Compliance was the hard part: a person signed off every change before it went live.",
    pipeline: ['Build', 'Launch prep', 'Compliance rounds', 'Lead delivery', 'Security'],
    problem: pt(
      p("A marketing site built to turn paid-search traffic into enquiries, replacing an older WordPress site whose URLs had to be preserved, in a market where every claim has to stand up."),
      li("**One channel.** The contact form is the only route for paid traffic."),
      li("**Form registration.** Netlify registers forms by scanning static build HTML, while the form lives on server-rendered pages."),
      li("**Compliance.** All wording goes through compliance review before it can stay live."),
    ),
    approach: pt(
      li("Local-review-first: branch, commit locally, share a plain-English checklist by page, then push and open a pull request only after sign-off."),
      li("Compliance feedback captured as a tracked checklist and worked item by item on dated branches."),
      li("Dynamic service pages and a single compliance document in Sanity."),
      li("Security handled as its own later phase."),
      li("Agent-assisted: the agent drafted code and plain-English client updates, with human compliance sign-off on every change."),
    ),
    decisions: pt(
      li("**Compliance text behind one helper with hardcoded fallbacks,** so the site never breaks if the CMS is down."),
      li("**One risk sentence covering residential and buy-to-let,** instead of per-page variations."),
    ),
    verification: pt(
      li("Page-by-page dev checklist, a local build, and reads of the live CMS content after deploy."),
      li("Human compliance sign-off before anything went live."),
    ),
    outcome: pt(
      p("Relaunched with old URLs redirected and the lead form delivering by email."),
    ),
    metrics: [],
    figures: [
      { _key: 'f1', kind: 'stat', label: 'Pull requests shipped', display: '~21' },
      { _key: 'f2', kind: 'stat', label: 'Delivery, part-time', display: '7.5 mo' },
    ],
    links: [],
  },
  {
    _id: 'case-lead-pipeline',
    _type: 'caseStudy',
    order: 5,
    slug: { _type: 'slug', current: 'lead-pipeline-dashboard' },
    title: 'Lead Pipeline Dashboard: a web app a three-person team works from daily',
    shortTitle: 'Lead Pipeline Dashboard',
    shortSummary: 'Daily lead discovery and scoring, with a full pack per lead.',
    sector: 'Lead generation',
    region: 'India and UAE',
    kind: 'Web app',
    role: 'Product, build, data model',
    stack: ['JavaScript', 'Supabase', 'Postgres', 'Row-level security', 'Vercel', 'Claude Code'],
    summary:
      'A Supabase-backed web app that finds and scores leads every day, writes the sales pack for each one, and replaced a paid lead-data plan for local leads.',
    pipeline: ['Daily discovery', 'Scoring', 'Database trigger', 'Lead pack', 'Full audit'],
    problem: pt(
      p('A three-person team was prospecting by hand in two markets and paying for a lead-data plan to fill the list. They needed leads found, ranked and ready to work without the manual research.'),
    ),
    approach: pt(
      li('A scheduled job **discovers and scores** real estate leads in the India and UAE markets every day.'),
      li('A **database trigger** writes a one-pager, a prospect brief, an implementation plan and an outreach draft for each new lead.'),
      li('A separate **audits page** runs a one-click full audit on any lead.'),
      li('Data lives in **Supabase (Postgres)** with **row-level security**, deployed on Vercel. Built with Claude Code.'),
    ),
    verification: pt(
      p('It is in daily use by the team that works the leads, so every change meets real work straight away.'),
    ),
    outcome: pt(
      p('The team worked **69 leads** from it and no longer pays for a lead-data plan for local leads. Users report saving about 15 hours of manual prospecting.'),
    ),
    metrics: [],
    headline: { value: '69', label: 'leads worked by a three-person team' },
    figures: [
      { _key: 'f1', kind: 'stat', label: 'Leads worked by a three-person team', display: '69' },
      { _key: 'f2', kind: 'stat', label: 'Manual prospecting saved, as reported by users', display: '~15 hrs' },
    ],
    links: [],
  },
  {
    _id: 'case-job-hunt',
    _type: 'caseStudy',
    order: 6,
    slug: { _type: 'slug', current: 'remote-job-hunt-dashboard' },
    title: 'Remote Job Hunt Dashboard: 9,700 listings screened a run',
    shortTitle: 'Remote Job Hunt Dashboard',
    shortSummary: 'Screens listings from 108 sources and drafts a note per role.',
    sector: 'Personal tool',
    region: 'Remote',
    kind: 'Web app',
    role: 'Product, build, scoring rules',
    stack: ['Python', 'Flask', 'SQLite', 'Claude Code'],
    summary:
      'A Flask app that screens about 9,700 listings per run from 108 sources, filters and scores them, and tracks every application. In use since November 2026.',
    pipeline: ['108 sources', 'Filters', 'Scoring', 'Drafted note', 'Tracker'],
    problem: pt(
      p('A remote job search means checking hundreds of listings across job boards and company careers pages, most of them a poor fit.'),
    ),
    approach: pt(
      li('Pulls from **108 sources**: 8 job boards and 100 company careers pages, about 9,700 listings per run.'),
      li('Filters by **hiring eligibility, role level, stack and salary**, and learns from the jobs I skip.'),
      li('Drafts a note for each role and tracks applications and outreach in one place.'),
      li('Runs daily on a scheduler. **Python, Flask and SQLite**, built with Claude Code.'),
    ),
    verification: pt(
      p('Automated tests cover the filter and scoring rules, so a change to either shows up before a run does.'),
    ),
    outcome: pt(
      p('In daily use since November 2026: one ranked list a day instead of hundreds of tabs.'),
    ),
    metrics: [],
    headline: { value: '9,700', label: 'listings screened per run' },
    figures: [
      { _key: 'f1', kind: 'stat', label: 'Listings screened per run', display: '9,700' },
      { _key: 'f2', kind: 'stat', label: 'Sources: 8 job boards and 100 careers pages', display: '108' },
    ],
    links: [],
  },
  {
    _id: 'case-this-site',
    _type: 'caseStudy',
    order: 7,
    slug: { _type: 'slug', current: 'this-portfolio' },
    title: 'This portfolio, built the way I build client sites',
    shortTitle: 'This portfolio',
    shortSummary: 'The one build you can inspect, gated in CI.',
    sector: 'Personal',
    region: 'Open source',
    kind: 'Proof of work',
    role: 'Everything',
    stack: ['Astro', 'Sanity CMS', 'Portable Text', 'Claude Code', 'Playwright', 'axe-core', 'Lighthouse CI', 'GitHub Actions', 'Vercel'],
    summary:
      'Client work is under NDA, so this site is the part you can inspect: Sanity content model, static Astro build, and the same three gates running in CI.',
    pipeline: ['Sanity schema', 'Seed / GROQ', 'Astro static build', 'Playwright + axe', 'Lighthouse CI', 'Vercel'],
    problem: pt(
      p('I can\'t show client sites, names or screenshots. The work needed a stand-in that proves the same skills and that anyone can check.'),
    ),
    approach: pt(
      li('Case studies are modelled in **Sanity** with Portable Text bodies. Without a Sanity project the build falls back to seeded content of the same shape, which also exports as NDJSON for import.'),
      li('A fully static **Astro** build: no client framework, self-hosted subset fonts, and a few small inline scripts for the key pad, counters and time-zone chart.'),
      li('Built with **Claude Code** using the same plan-first, gated workflow as client work.'),
    ),
    verification: pt(
      li('**Playwright visual diffs** at 375, 768 and 1280 px for every page.'),
      li('**axe-core** on every page with WCAG 2.2 AA rules, contrast at 4.5:1.'),
      li('**Lighthouse CI** asserting 95+ in performance, accessibility, best practices and SEO.'),
      li('All three run in **GitHub Actions** on every push and pull request. The scores in the "Audited" panel come from the last run.'),
    ),
    outcome: pt(
      p('A site whose claims are checked by its own pipeline. The numbers on the home page are written by the audit script, not typed by hand.'),
    ),
    metrics: [],
    links: [
      { _key: 'l1', label: 'verify-gates: visual diffs, accessibility checks and Lighthouse budgets', url: 'https://github.com/ashar-kgit/verify-gates' },
    ],
  },
];

/** Results for projects that have figures but no full case study. Sector only, no names. */
export const results = [
  {
    _id: 'result-home-services',
    _type: 'result',
    order: 1,
    sector: 'Home services',
    summary: 'A lead-generation website built around one clear action.',
    figures: [
      { _key: 'f1', kind: 'compare', label: 'Tracked form completions', display: '+80%', from: 50, to: 90, fromLabel: 'Sep 2026', toLabel: 'Nov 2026', ga: true },
      { _key: 'f2', kind: 'compare', label: 'Sessions', display: '+48%', from: 100, to: 148, fromLabel: 'Launch month', toLabel: 'Nov 2026', indexed: true, ga: true },
    ],
  },
  {
    _id: 'result-automotive',
    _type: 'result',
    order: 2,
    sector: 'Automotive services',
    summary: 'A local service site built around a guided, step-by-step enquiry.',
    figures: [
      { _key: 'f1', kind: 'compare', label: 'Search impressions', display: '3.0×', from: 2642, to: 8008, fromLabel: 'Jun 2026', toLabel: 'Nov 2026', note: '+5,366 (calculated)', ga: true },
    ],
  },
  {
    _id: 'result-gro',
    _type: 'result',
    order: 3,
    sector: 'AI SaaS · Gro',
    summary: 'Product design and the marketing site, as part of the core team.',
    figures: [{ _key: 'f1', kind: 'stat', label: 'Product of the Day on Product Hunt, at launch', display: '#2' }],
  },
];

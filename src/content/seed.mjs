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
    'I build and migrate production websites in Astro, React and Next.js, with Sanity CMS, for UK clients in mortgage, healthcare, travel and trade services. I work with AI coding agents like Claude Code and Cursor, plan first, and treat Playwright, axe-core and Lighthouse as gates, not afterthoughts.',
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
      'Build and ship custom-coded client sites in Astro, React and Next.js; migrate WordPress to Astro + Sanity; own technical SEO safeguards and run delivery end to end.',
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
      'Core design team member on a launch that ranked #2 Product of the Day on Product Hunt. Built asset frameworks and a brand guide for marketing, investor decks and growth campaigns.',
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
      'Design and UX lead across 17 B2B websites, creative direction for 15+ campaigns, and visual design. The base my front-end work grew out of.',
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
    title: 'A 21+ year travel business, rebuilt on Astro + Sanity with rankings intact',
    sector: 'Travel operator, 21+ years trading',
    region: 'UK',
    kind: 'Migration + rebuild',
    role: 'Front-end build, content modelling, technical SEO',
    stack: ['Astro', 'Sanity CMS', 'Portable Text', 'WordPress REST API', 'Claude Code', 'Playwright', 'axe-core', 'Lighthouse'],
    summary:
      'A content-rich, high-risk WordPress to Astro + Sanity migration and rebuild. Search rankings and URL parity held through launch, and within three months the business had a record sales month, in its off season.',
    pipeline: ['WordPress REST API', 'Content model', 'Portable Text', 'Block-count check', 'Sanity', 'Astro rebuild'],
    problem: pt(
      p('The business has been trading for more than 21 years, and its WordPress site carried two decades of tours, blog posts and the search rankings built on them. It had to move to a custom-coded Astro front end with Sanity as the CMS, and it was not only a migration: the site was rebuilt at the same time.'),
      p('That made it a risky move. Two risks set the plan: losing content in the conversion, and losing rankings at launch through changed URLs, trailing slashes or heading structure. For a business this established, either one would cost real revenue.'),
    ),
    approach: pt(
      p('I ran it as a phased, plan-first build with Claude Code, with a hard review stop after each phase:'),
      li('**Crawl and plan.** Map every URL and template, and model tours and blog posts as structured Sanity content types.'),
      li('**Like-for-like parity build.** Rebuild the existing pages in Astro before improving anything, so differences are easy to spot.'),
      li('**Targeted improvements.** Only after parity is signed off: the rebuild itself.'),
      p('Content came from the **WordPress REST API**, not scraped HTML, and was converted to **Portable Text**. URLs, trailing slashes and heading structure were preserved, legacy URLs got a redirect map, and `robots.txt` was handled for the old paths.'),
    ),
    verification: pt(
      li('**Import validation:** each converted document is checked against the block count of its WordPress source, so dropped content fails loudly.'),
      li('**Visual parity:** Playwright visual diffs at mobile, tablet and desktop widths.'),
      li('**Accessibility:** axe-core checks to a 4.5:1 contrast standard.'),
      li('**Performance:** Lighthouse for Core Web Vitals.'),
      li('**SEO parity:** URL, trailing-slash and heading checks plus the redirect map.'),
    ),
    outcome: pt(
      p('The site launched on Astro + Sanity **without losing its search rankings or URL parity**. Tours and blog posts are now structured Sanity content instead of WordPress pages.'),
      p('Within three months of the relaunch the business had a **record sales month**, and it came in what is normally an off-season month.'),
    ),
    metrics: [
      { _key: 'm0', label: 'Sales after relaunch', value: 'Record month within 3 months, in the off season' },
      { _key: 'm4', label: 'Search rankings and URL parity', value: 'Held through launch' },
      { _key: 'm1', label: 'Documents migrated', value: 'TODO: number of tours + posts' },
      { _key: 'm2', label: 'Lighthouse performance, before → after', value: 'TODO: scores' },
      { _key: 'm3', label: 'URLs preserved / redirected', value: 'TODO: counts' },
    ],
  },
  {
    _id: 'case-finance-health-landing',
    _type: 'caseStudy',
    order: 2,
    slug: { _type: 'slug', current: 'mortgage-healthcare-landing-pages' },
    title: 'Paid-campaign landing pages with A/B variants',
    sector: 'Mortgage & healthcare',
    region: 'UK',
    kind: 'Landing pages',
    role: 'Design, front-end build, release',
    stack: ['Astro', 'React', 'Next.js', 'Design tokens', 'Netlify', 'Vercel', 'GitHub PRs'],
    summary:
      'Conversion-focused landing pages for paid ad campaigns, built with A/B test variants on top of a design-token system so variants stay on brand.',
    pipeline: ['Brand guide', 'Design tokens', 'Components', 'Variant A / B', 'PR review', 'Deploy'],
    problem: pt(
      p('Paid campaigns in mortgage and healthcare need landing pages that can be tested, not just launched. Each test variant has to stay on brand and stay fast, and in regulated sectors nothing should reach production without review.'),
    ),
    approach: pt(
      li('Produced **brand guides and design token systems** for the client sites, so colour, type and spacing come from one source.'),
      li('Built the pages as components in Astro, React or Next.js, with **A/B test variants** composed from the same parts.'),
      li('Shipped through **Git and GitHub pull requests**, deployed on Netlify and Vercel.'),
    ),
    verification: pt(
      li('Changes go through pull-request review before release.'),
      li('My standard automated gates: Playwright visual diffs at three widths, axe-core at 4.5:1 contrast, Lighthouse for Core Web Vitals.'),
    ),
    outcome: pt(
      p('Landing pages and variants built from a shared token system, released through reviewed pull requests.'),
    ),
    metrics: [
      { _key: 'm1', label: 'Pages / variants shipped', value: 'TODO: counts' },
      { _key: 'm2', label: 'Test result or conversion change', value: 'TODO: only if the client allows sharing' },
    ],
  },
  {
    _id: 'case-meta-ads-studio',
    _type: 'caseStudy',
    order: 3,
    slug: { _type: 'slug', current: 'meta-ads-creative-studio' },
    title: 'Meta Ads Creative Studio, an AI-assisted internal tool',
    sector: 'Internal tool',
    region: 'Agency',
    kind: 'AI tool',
    role: 'Concept, build, prompt design',
    stack: ['Claude Code', 'Claude API', 'OpenRouter', 'Canva MCP', 'HTML'],
    summary:
      'An HTML dashboard that turns a structured creative brief into ad copy variants through the Claude API, then produces a Canva design brief.',
    pipeline: ['Structured brief', 'Claude API', 'Copy variants', 'Canva design brief'],
    problem: pt(
      p('Every Meta ads campaign needs two things: copy variants and a design brief. The aim was to get both from one structured input instead of writing each from a blank page.'),
    ),
    approach: pt(
      li('Built with **Claude Code**: an HTML dashboard that takes a **structured creative brief**.'),
      li('The brief goes to the **Claude API** (with OpenRouter) to generate ad copy variants.'),
      li('Through the **Canva MCP**, the tool produces a Canva design brief to go with the copy.'),
      li('Turned recurring workflows, such as weekly recaps and content drafting, into **reusable Claude skills**.'),
    ),
    verification: pt(
      p('The brief is structured, so every run starts from the same fields and variants can be compared like for like.'),
    ),
    outcome: pt(
      p('Copy variants and a design brief from one structured input, plus a set of reusable skills for the team\'s recurring work.'),
    ),
    metrics: [
      { _key: 'm1', label: 'How outputs are reviewed before use', value: 'TODO: describe the human review step' },
      { _key: 'm2', label: 'Time saved per campaign', value: 'TODO: only if measured' },
    ],
  },
  {
    _id: 'case-this-site',
    _type: 'caseStudy',
    order: 4,
    slug: { _type: 'slug', current: 'this-portfolio' },
    title: 'This portfolio, built the way I build client sites',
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
      li('A fully static **Astro** build: no client framework, self-hosted subset fonts, one small inline script.'),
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
  },
];

// Lighthouse CI: runs against the static build in ./dist with the default (mobile, throttled) profile.
const pages = ['/', '/work/travel-wordpress-to-astro-sanity/', '/work/this-portfolio/'];

module.exports = {
  ci: {
    collect: {
      staticDistDir: './dist',
      url: pages.map((p) => `http://localhost${p}`),
      numberOfRuns: 3,
      settings: { chromeFlags: '--headless=new --no-sandbox' },
    },
    assert: {
      assertions: {
        'categories:performance': ['error', { minScore: 0.95, aggregationMethod: 'median-run' }],
        'categories:accessibility': ['error', { minScore: 0.95, aggregationMethod: 'median-run' }],
        'categories:best-practices': ['error', { minScore: 0.95, aggregationMethod: 'median-run' }],
        'categories:seo': ['error', { minScore: 0.95, aggregationMethod: 'median-run' }],
      },
    },
    upload: { target: 'filesystem', outputDir: './.lighthouseci/reports' },
  },
};

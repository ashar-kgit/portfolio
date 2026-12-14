import { existsSync, readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { pages } from './pages';

const escape = (t: string) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Client/agency names to keep off the site. Kept out of this public repo on purpose. */
function bannedTerms(): RegExp[] {
  const fromFile = existsSync('.anon-banned.txt') ? readFileSync('.anon-banned.txt', 'utf8').split(/\r?\n/) : [];
  const fromEnv = (process.env.ANON_BANNED_TERMS ?? '').split(',');
  return [...fromFile, ...fromEnv]
    .map((t) => t.trim())
    .filter(Boolean)
    .map((t) => new RegExp(escape(t), 'i'));
}

test.describe('content guards', () => {
  test.beforeEach(({}, info) => test.skip(info.project.name !== 'desktop', 'viewport-independent: run once'));

  test('hero carries the exact headline and availability', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('h1')).toHaveText(
      'Front-End Developer | Astro, React & Next.js | Sanity CMS | Agentic Development',
    );
    await expect(page.getByText('India (IST, UTC+05:30)').first()).toBeVisible();
    await expect(page.getByText(/full-time or contract \(B2B or EOR\)/i).first()).toBeVisible();
  });

  test('contact links and CV download resolve', async ({ page, request }) => {
    await page.goto('/');
    await expect(page.locator('a[href="mailto:heyitsashar@gmail.com"]').first()).toBeVisible();
    await expect(page.locator('a[href="https://www.linkedin.com/in/ashar-elvasync"]').first()).toBeVisible();
    await expect(page.locator('a[href="https://github.com/ashar-kgit"]').first()).toBeAttached();

    // The CV is optional (kept out of the public repo until a phone-free version exists).
    // Whatever CV links are rendered must download a real PDF; none may point at a missing file.
    const cvLinks = await page.locator('a[download]').evaluateAll((as) => as.map((a) => a.getAttribute('href')));
    for (const href of new Set(cvLinks)) {
      const res = await request.get(href!);
      expect(res.status(), `${href}`).toBe(200);
      expect(res.headers()['content-type']).toContain('pdf');
    }
  });

  test('the CV is prominent: header button on every page, key pad, band and contact on home', async ({ page }) => {
    for (const p of pages) {
      await page.goto(p.path);
      const header = page.locator('.site-header a[data-cv="header"]');
      await expect(header, `${p.path} header CV button`).toBeVisible();
      await expect(header).toHaveAttribute('download', 'Ashar_Khan_CV.pdf');
    }
    await page.goto('/');
    await expect(page.locator('[data-pad] a[download]')).toHaveCount(1);
    await expect(page.locator('a[data-cv="band"]')).toBeAttached();
    await expect(page.locator('#contact a[download]')).toHaveCount(1);
  });

  test('clicking the CV button downloads the PDF', async ({ page }) => {
    await page.goto('/');
    const [download] = await Promise.all([
      page.waitForEvent('download'),
      page.locator('a[data-cv="header"]').click(),
    ]);
    expect(download.suggestedFilename()).toBe('Ashar_Khan_CV.pdf');
    const path = await download.path();
    const { readFileSync } = await import('node:fs');
    expect(readFileSync(path!).subarray(0, 5).toString()).toBe('%PDF-');
  });

  test('case studies stay broad: no identifying or unfinished material', async ({ page }) => {
    // Agreed with Ashar: no link between the travel clients, no counts that pin down a business,
    // and nothing about faults or open items.
    const banned = [/\brail\b/i, /sister brand/i, /parent brand/i, /\d+ clinics/i, /needs my input/i, /would do differently/i, /pitfall/i];
    for (const p of pages) {
      await page.goto(p.path);
      const text = await page.locator('body').innerText();
      for (const re of banned) expect(text, `${p.path} contains ${re}`).not.toMatch(re);
    }
  });

  test('repo links point only at the public rebuild repos', async ({ page }) => {
    const allowed = /^https:\/\/github\.com\/ashar-kgit\/(wp-to-astro-sanity|verify-gates|ad-creative-studio)$/;
    let found = 0;
    for (const p of pages.filter((x) => x.path.startsWith('/work/'))) {
      await page.goto(p.path);
      for (const href of await page.locator('.repos a').evaluateAll((as) => as.map((a) => a.getAttribute('href')!))) {
        expect(href).toMatch(allowed);
        found++;
      }
    }
    expect(found).toBeGreaterThanOrEqual(5);
  });

  test('no TODO placeholders leak into the production build', async ({ page }) => {
    for (const p of pages) {
      await page.goto(p.path);
      await expect(page.locator('body')).not.toContainText('TODO');
    }
  });

  test('GroundAI is named next to its Product Hunt launch', async ({ page }) => {
    await page.goto('/');
    const row = page.locator('.ledger__row', { hasText: 'GroundAI (Gro)' });
    await expect(row).toHaveCount(1);
    await expect(row).toContainText('#2 Product of the Day on Product Hunt');
  });

  test('anonymised: no client or agency names on any page', async ({ page }) => {
    // GroundAI is named on purpose (Ashar confirmed 2026-12-05). Clients and the agency are not.
    // The names themselves must not live in this public repo: they come from the untracked
    // .anon-banned.txt (one term per line) or the ANON_BANNED_TERMS secret (comma-separated).
    const banned = bannedTerms();
    test.skip(banned.length === 0, 'No banned terms configured (.anon-banned.txt or ANON_BANNED_TERMS)');
    for (const p of pages) {
      await page.goto(p.path);
      const text = await page.locator('body').innerText();
      for (const re of banned) expect(text, `${p.path} contains ${re}`).not.toMatch(re);
    }
  });

  test('charted results match the source figures and sit on the right pages', async ({ page }) => {
    const card = (name: string) => page.locator('#results .result', { hasText: name });
    await page.goto('/');
    await expect(card('Adventure travel')).toContainText('+97%');
    await expect(card('Adventure travel')).toContainText('9.7 → 7.6');
    await expect(card('psychology')).toContainText('+150%');
    await expect(card('psychology')).toContainText('3.8×');
    await expect(card('Home services')).toContainText('+80%');
    await expect(card('Automotive')).toContainText('2,642');
    await expect(card('Automotive')).toContainText('8,008');
    await expect(page.locator('#results [data-caveat]')).toContainText('not the build alone');

    // Derived numbers agree with the raw ones.
    expect(Math.round((90 / 50 - 1) * 100)).toBe(80);
    expect(Math.round((25 / 10 - 1) * 100)).toBe(150);
    expect((8008 / 2642).toFixed(1)).toBe('3.0');
    expect((9.7 - 7.6).toFixed(1)).toBe('2.1');
  });

  test('every page that shows GA4 or Search Console figures carries the caveat', async ({ page }) => {
    for (const p of pages) {
      await page.goto(p.path);
      const text = await page.locator('main').innerText();
      if (/\+97%|\+150%|3\.8×|\+80%|8,008/.test(text)) {
        await expect(page.locator('[data-caveat], .stats__note').first(), p.path).toContainText('not the build alone');
      }
    }
  });

  test('key pad keys are real links and letter shortcuts need focus', async ({ page }) => {
    await page.goto('/');
    const keys = page.locator('[data-pad] a.key');
    await expect(keys).toHaveCount(7);
    for (const key of await keys.all()) await expect(key).toHaveAttribute('href', /.+/);

    let downloads = 0;
    page.on('download', () => downloads++);
    await page.keyboard.press('c');
    await page.waitForTimeout(400);
    expect(downloads, 'no page-wide single-key shortcut').toBe(0);
    await keys.first().focus();
    const [download] = await Promise.all([page.waitForEvent('download'), page.keyboard.press('c')]);
    expect(download.suggestedFilename()).toBe('Ashar_Khan_CV.pdf');
  });
});

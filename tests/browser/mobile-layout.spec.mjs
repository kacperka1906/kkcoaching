import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page, baseURL }) => {
  await page.route('**/*', route => route.request().url().startsWith(baseURL + '/')
    ? route.continue() : route.abort());
});

for (const path of ['/', '/pl/']) {
  for (const [width, height] of [[360, 800], [390, 800], [412, 872], [412, 1744]]) {
    test(`first consultation link above consent banner: ${path} ${width}x${height}`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await page.goto(path);
      const banner = page.locator('#cookie-banner');
      const link = page.locator('.hero-ctas a').first();
      await expect(banner).toBeVisible();
      const cta = await link.boundingBox();
      expect(cta.y).toBeGreaterThanOrEqual(72);
      expect(cta.y + cta.height).toBeLessThanOrEqual((await banner.boundingBox()).y);
      await expect(link).toHaveAttribute('href', path + 'contact/');
      expect(await link.evaluate(el => {
        const r = el.getBoundingClientRect();
        return el.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2));
      })).toBe(true);
    });
  }

  test(`reserve the square coach photo on the PT page: ${path}`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 800 });
    let resume;
    const gate = new Promise(resolve => { resume = resolve; });
    // Astro preview has no Netlify image CDN. Use the same square source.
    await page.route('**/images/photo-collage.png-1-.png', async route => {
      await gate;
      await route.fulfill({ path: 'public/images/photo-collage-source.png' });
    });
    const photo = page.locator('.coach-proof img');
    let before;
    try {
      await page.goto(path + 'personal-training-cwmbran/', { waitUntil: 'domcontentloaded' });
      await photo.scrollIntoViewIfNeeded();
      before = await photo.boundingBox();
      expect(await photo.evaluate(img => img.complete)).toBe(false);
      expect(before.height).toBeCloseTo(before.width, 0);
    } finally {
      resume();
    }
    await photo.evaluate(img => img.decode());
    expect((await photo.boundingBox()).height).toBeCloseTo(before.height, 0);
  });

  test(`reserve the lazy transformation photo before download: ${path}`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 800 });
    let resume;
    const gate = new Promise(resolve => { resume = resolve; });
    await page.route('**/images/client-transformation-*.svg', async route => {
      await gate;
      await route.continue();
    });
    await page.goto(path, { waitUntil: 'domcontentloaded' });
    const photo = page.locator('#transformations .transform-card > img');
    await photo.scrollIntoViewIfNeeded();
    const before = await photo.boundingBox();
    try {
      expect(await photo.evaluate(img => img.complete)).toBe(false);
      expect(before.height).toBeCloseTo(before.width * 5 / 4, 0);
    } finally {
      resume();
    }
    await photo.evaluate(img => img.decode());
    expect((await photo.boundingBox()).height).toBeCloseTo(before.height, 0);
  });

  test.describe(`header without scripts: ${path}`, () => {
    test.use({ javaScriptEnabled: false });
    test('mobile space is already present in HTML and does not double up', async ({ page }) => {
      for (const suffix of ['', 'personal-training-cwmbran/']) {
        await page.setViewportSize({ width: 390, height: 800 });
        await page.goto(path + suffix);
        await expect(page.locator('body')).toHaveCSS('padding-top', '72px');
        expect((await page.locator('#main').boundingBox()).y).toBe(72);
        await page.setViewportSize({ width: 1440, height: 900 });
        await expect(page.locator('body')).toHaveCSS('padding-top', '0px');
      }
    });
  });
}

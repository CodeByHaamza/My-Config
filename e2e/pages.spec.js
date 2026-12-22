import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';

// Toutes les pages du plan de site, sur le vrai build : elles s'affichent, sans
// erreur dans la console, sans fichier manquant et sans défilement horizontal.
const paths = [...readFileSync('dist/sitemap.xml', 'utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map(
  ([, url]) => new URL(url).pathname.replace(/^\/My-Config\//, ''),
);
const PIXEL = Buffer.from('R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7', 'base64');

for (const path of paths) {
  test(`/${path}`, async ({ page, baseURL }) => {
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('console', (message) => message.type() === 'error' && errors.push(message.text()));
    page.on('response', (response) => {
      if (response.url().startsWith(baseURL) && response.status() >= 400)
        errors.push(`${response.status()} ${response.url()}`);
    });
    // Les images des éditeurs viennent de Steam : le test ne doit pas en dépendre.
    await page.route(/steamstatic\.com/, (route) =>
      route.fulfill({
        body: PIXEL,
        contentType: 'image/gif',
        headers: { 'access-control-allow-origin': '*' },
      }),
    );
    await page.goto(path);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page).toHaveTitle(/My Config/);
    await page.waitForTimeout(1500);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(1);
    expect(errors).toEqual([]);
  });
}

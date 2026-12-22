import { expect, test } from '@playwright/test';

test.skip(({ isMobile }) => isMobile, 'Parcours au clavier et à la souris');

test('du menu à une pièce, puis à la suivante', async ({ page }) => {
  await page.goto('composants');
  await page
    .getByRole('link', { name: /Carte graphique/ })
    .last()
    .click();
  await expect(page).toHaveURL(/composants\/gpu/);
  await page.getByRole('link', { name: /Suivant/ }).click();
  await expect(page).toHaveURL(/composants\/cpu/);
});

test('une adresse inconnue affiche la page perdue', async ({ page }) => {
  await page.goto('nulle-part');
  await expect(page.locator('h1')).toBeVisible();
  await expect(page.locator('main').getByRole('link').first()).toBeVisible();
});

test('le terminal répond', async ({ page }) => {
  await page.goto('logiciels/terminal');
  const input = page.getByRole('textbox').first();
  await input.fill('cat composants/gpu.txt');
  await input.press('Enter');
  await expect(page.getByText('GeForce RTX 5080 GAMING OC').last()).toBeVisible();
});

import { expect, test } from '@playwright/test';

test.skip(({ isMobile }) => !isMobile, 'Menu du téléphone');

test('le menu couvre l’écran et mène à une page', async ({ page }) => {
  await page.goto('');
  await page.getByRole('button', { name: 'Ouvrir le menu' }).click();
  const games = page.getByRole('navigation').getByRole('link', { name: 'Hollow Knight' });
  await games.scrollIntoViewIfNeeded();
  await expect(games).toBeInViewport();
  const menu = await page.getByTestId('menu-telephone').boundingBox();
  expect(menu.height).toBeGreaterThan(700);
  await games.click();
  await expect(page).toHaveURL(/hollow-knight/);
});

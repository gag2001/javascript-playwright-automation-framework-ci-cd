const { test, expect } = require('@playwright/test');
const { InventoryPage } = require('../pages/InventoryPage');

// Skip the login UI: saucedemo only checks the "session-username" cookie,
// so we set it ourselves and go straight to the dashboard.
test.describe('Login bypass (no login UI)', () => {
  test.beforeEach(async ({ context }) => {
    await context.addCookies([
      { name: 'session-username', value: 'standard_user', url: 'https://www.saucedemo.com' },
    ]);
  });

  test('opens the dashboard directly as a logged-in user', async ({ page }) => {
    const inventory = new InventoryPage(page);
    await page.goto('/inventory.html');
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventory.title).toHaveText('Products');
  });

  test('can add to cart without going through login', async ({ page }) => {
    const inventory = new InventoryPage(page);
    await page.goto('/inventory.html');
    await inventory.addToCart('Sauce Labs Backpack');
    await expect(inventory.cartBadge).toHaveText('1');
  });
});

test('without the cookie, the dashboard is not accessible', async ({ page }) => {
  await page.goto('/inventory.html');
  await expect(page).toHaveURL('https://www.saucedemo.com/');
  await expect(page.locator('[data-test="error"]')).toContainText('only access');
});

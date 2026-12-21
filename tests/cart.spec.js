const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');

const BACKPACK = 'Sauce Labs Backpack';
const BIKE_LIGHT = 'Sauce Labs Bike Light';

test.describe('Cart on inventory page', () => {
  let inventory;

  test.beforeEach(async ({ page }) => {
    const login = new LoginPage(page);
    inventory = new InventoryPage(page);
    await login.open();
    await login.login('standard_user', 'secret_sauce');
    await expect(inventory.title).toHaveText('Products');
  });

  test('cart is empty after login', async () => {
    await expect(inventory.cartBadge).toHaveCount(0);
  });

  test('adding items updates the cart badge', async () => {
    await inventory.addToCart(BACKPACK);
    // INTENTIONAL FAILURE for practising the CI report: real value is '1'
    await expect(inventory.cartBadge).toHaveText('2');
    await expect(inventory.removeButton(BACKPACK)).toBeVisible();

    await inventory.addToCart(BIKE_LIGHT);
    await expect(inventory.cartBadge).toHaveText('2');
    await expect(inventory.removeButton(BIKE_LIGHT)).toBeVisible();
  });

  test('removing items updates the cart badge', async () => {
    await inventory.addToCart(BACKPACK);
    await inventory.addToCart(BIKE_LIGHT);
    await expect(inventory.cartBadge).toHaveText('2');

    await inventory.removeFromCart(BIKE_LIGHT);
    await expect(inventory.cartBadge).toHaveText('1');
    await expect(inventory.addButton(BIKE_LIGHT)).toBeVisible();

    await inventory.removeFromCart(BACKPACK);
    await expect(inventory.cartBadge).toHaveCount(0);
    await expect(inventory.addButton(BACKPACK)).toBeVisible();
  });
});

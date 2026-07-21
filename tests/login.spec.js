import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
test('Login to SauceDemo', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
const loginPage = new LoginPage(page);
const inventoryPage = new InventoryPage(page);
  await loginPage.login('standard_user', 'secret_sauce');
await inventoryPage.addBackpackToCart();
await inventoryPage.addBikeLightToCart();
await inventoryPage.removeBackpackFromCart();
await inventoryPage.openCart();
  await expect(page).toHaveURL(/cart.html/);
});
test('Login with problem_user', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');

    const loginPage = new LoginPage(page);

    await loginPage.login('problem_user', 'secret_sauce');
    await expect(page).toHaveURL(/inventory.html/);
});
test('Login with performance_glitch_user', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');

    const loginPage = new LoginPage(page);

    await loginPage.login('performance_glitch_user', 'secret_sauce');

    await expect(page).toHaveURL(/inventory.html/);
});
test('Login with locked_out_user', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  const loginPage = new LoginPage(page);

  await loginPage.login('locked_out_user', 'secret_sauce');

  await expect(page.locator('[data-test="error"]'))
    .toContainText('Sorry, this user has been locked out.');
});
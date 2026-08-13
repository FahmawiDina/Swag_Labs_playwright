import { test,expect}from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { loginData } from '../data/LoginData';
import { urls } from '../data/Urls';


test('Sanity - Login successfully', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.goto(urls.baseUrl);
   await loginPage.login(
    loginData.standardUser.username,
    loginData.standardUser.password
);

    await inventoryPage.verifyInventoryPage();
});
test('Sanity - Inventory is available', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.goto(urls.baseUrl);
    await loginPage.login(
       loginData.standardUser.username,
    loginData.standardUser.password
        
    );

    await inventoryPage.verifyInventoryPage();
});

test('Sanity - Cart is available', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.goto(urls.baseUrl);
await loginPage.login(
    loginData.standardUser.username,
    loginData.standardUser.password
);

    await inventoryPage.openCart();
});

test('Sanity - Add one product', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.goto(urls.baseUrl);
  await loginPage.login(
    loginData.standardUser.username,
    loginData.standardUser.password
);

    await inventoryPage.firstItem.click();
    await inventoryPage.secondItem.click();

await expect(inventoryPage.cartBadge).toHaveText('2');

await inventoryPage .openCart();
await expect(inventoryPage.cartItems).toHaveCount(2);
await inventoryPage.checkoutButton.click();
await inventoryPage.verifyCheckoutStepOne();

await inventoryPage.firstName.fill('John');
await inventoryPage.lastName.fill('Doe');
await inventoryPage.postalCode.fill('12345');

await inventoryPage.continueCheckout();
await inventoryPage.verifyCheckoutStepTwo();

await inventoryPage.finishCheckout();
await inventoryPage.verifyCheckoutComplete();
await inventoryPage.verifyOrderCompleted();


});
test('Locked out user cannot login', async ({ page }) => {
    const loginPage = new LoginPage(page);
await loginPage.goto(urls.baseUrl);
await loginPage.login(
    loginData.lockedOutUser.username,
    loginData.lockedOutUser.password
);
await loginPage.verifyLockedOutError();

});

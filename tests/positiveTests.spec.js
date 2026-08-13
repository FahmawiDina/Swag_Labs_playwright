import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { loginData } from '../data/LoginData';
import { urls } from '../data/Urls';

test('Positive Flow - Add 2 products and Checkout', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    await loginPage.goto(urls.baseUrl);
await loginPage.login(
    loginData.standardUser.username,
    loginData.standardUser.password
);

    await inventoryPage.verifyInventoryPage();

    await inventoryPage.addTwoProducts();


    await inventoryPage.openCart();
    await inventoryPage.verifyCart();

    await inventoryPage.checkout(
        'John',
        'Doe',
        '12345'
    );
    await inventoryPage.verifyCheckoutStepOne();

await inventoryPage.continueCheckout();

await inventoryPage.verifyCheckoutStepTwo();

await inventoryPage.finishCheckout();

await inventoryPage.verifyCheckoutComplete();

    await inventoryPage.verifyOrderCompleted();
});

import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { urls } from '../data/Urls';

test('Invalid Login', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto(urls.baseUrl);
    await loginPage.login('standard_user', 'wrong_password');
    await loginPage.verifyLoginError();
});
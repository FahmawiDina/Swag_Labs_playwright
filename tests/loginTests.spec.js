import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { loginData } from '../data/LoginData';
import { urls } from '../data/Urls';

test('Successful Login', async ({ page }) => {
  const loginPage = new LoginPage(page);

 await loginPage.goto(urls.baseUrl);

  await loginPage.login(
    loginData.standardUser.username,
    loginData.standardUser.password
);
    await loginPage.verifySuccessfulLogin();
});
test('Negative - problem_user wrong password', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto(urls.baseUrl);

    await loginPage.login(
        loginData.problemUser.username,
        
      'wrong_password'
    );

    await loginPage.verifyLoginError();

});
test('Successful Login - performance_glitch_user', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto(urls.baseUrl);

    await loginPage.login(
        loginData.performanceUser.username,
        loginData.performanceUser.password
    );

    await loginPage.verifySuccessfulLogin();
});
test('Successful Login - error_user', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto(urls.baseUrl);

    await loginPage.login(
        loginData.errorUser.username,
        loginData.errorUser.password
    );

    await loginPage.verifySuccessfulLogin();
});
test('Successful Login - visual_user', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto(urls.baseUrl);

    await loginPage.login(
        loginData.visualUser.username,
        loginData.visualUser.password
    );

    await loginPage.verifySuccessfulLogin();
});

test('Negative - Locked out user', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto(urls.baseUrl);

    await loginPage.login(
        loginData.lockedOutUser.username,
        loginData.lockedOutUser.password
    );

    await loginPage.verifyLockedOutError();

});

test('invalid username cannot login', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto(urls.baseUrl);

    await loginPage.login(
        loginData.performanceUser.wrongUsername,
        loginData.standardUser.password
    );

    await loginPage.verifyLoginError();
});



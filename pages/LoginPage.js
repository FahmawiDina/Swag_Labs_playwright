import { expect } from '@playwright/test';

export class LoginPage {
  constructor(page) {
    this.page = page;
    this.usernameInput = page.locator('#user-name');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.locator('#login-button');
    this.inventoryTitle = page.locator('.title');
    this.errorMessage = page.locator('[data-test="error"]');
  }

  async goto(url) {
    await this.page.goto(url);
  }

  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async verifySuccessfulLogin() {
    await expect(this.inventoryTitle).toHaveText('Products');
  }

  async verifyLoginError() {
    await expect(this.errorMessage).toBeVisible();
  }
  async verifyLockedOutError() {
    await expect(this.errorMessage).toContainText('Sorry, this user has been locked out.' );
    
  };
}
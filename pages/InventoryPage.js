import { expect } from '@playwright/test';

export class InventoryPage {
    constructor(page) {
        this.page = page;

        this.inventoryTitle = page.locator('.title');
        this.pageTitle = page.locator('.title');

        this.cartBadge = page.locator('.shopping_cart_badge');
        this.cartButton = page.locator('.shopping_cart_link');
        this.cartItems = page.locator('.cart_item');

        this.firstItem = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
        this.secondItem = page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]');

        this.checkoutButton = page.locator('[data-test="checkout"]');

        this.firstName = page.locator('[data-test="firstName"]');
        this.lastName = page.locator('[data-test="lastName"]');
        this.postalCode = page.locator('[data-test="postalCode"]');

        this.continueButton = page.locator('[data-test="continue"]');
        this.finishButton = page.locator('[data-test="finish"]');

        this.completeHeader = page.locator('.complete-header');
    }

    async verifyInventoryPage() {
        await expect(this.inventoryTitle).toHaveText('Products');
    }

    async addTwoProducts() {
        await this.firstItem.click();
        await this.secondItem.click();
        await expect(this.cartBadge).toHaveText('2');
    }

    async openCart() {
        await this.cartButton.click();
    }

    async verifyCart() {
        await expect(this.cartItems).toHaveCount(2);
    }

    async checkout(first, last, zip) {
        await this.checkoutButton.click();

        await this.firstName.fill(first);
        await this.lastName.fill(last);
        await this.postalCode.fill(zip);
    }

    async verifyCheckoutStepOne() {
        await expect(this.page).toHaveURL(/checkout-step-one/);
        await expect(this.pageTitle).toHaveText('Checkout: Your Information');
    }

    async continueCheckout() {
        await this.continueButton.click();
    }

    async verifyCheckoutStepTwo() {
        await expect(this.page).toHaveURL(/checkout-step-two/);
        await expect(this.pageTitle).toHaveText('Checkout: Overview');
    }

    async finishCheckout() {
        await this.finishButton.click();
    }

    async verifyCheckoutComplete() {
        await expect(this.page).toHaveURL(/checkout-complete/);
        await expect(this.pageTitle).toContainText('Checkout: Complete');
    }

    async verifyOrderCompleted() {
        await expect(this.completeHeader).toContainText('Thank you');
    }
}

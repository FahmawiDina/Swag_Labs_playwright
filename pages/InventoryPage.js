export class InventoryPage {
  constructor(page) {
    this.page = page;
this.addBackpackButton = page.locator('#add-to-cart-sauce-labs-backpack');
this.addBikeLightButton = page.locator('#add-to-cart-sauce-labs-bike-light');
    this.shoppingCart = page.locator('.shopping_cart_link');
  }

  async addBackpackToCart() {
    await this.addBackpackButton.click();
  }
  async addBikeLightToCart() {
    await this.addBikeLightButton.click();
}

async removeBackpackFromCart() {
    await this.page.locator('#remove-sauce-labs-backpack').click();
}
  async openCart() {
    await this.shoppingCart.click();
  }
}
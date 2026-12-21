// Page Object for the products list (inventory.html).
class InventoryPage {
  constructor(page) {
    this.page = page;
    this.title = page.locator('[data-test="title"]');
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
  }

  // Product names are used as slugs: "Sauce Labs Backpack" -> "sauce-labs-backpack"
  slug(product) {
    return product.toLowerCase().replace(/\s+/g, '-');
  }

  addButton(product) {
    return this.page.locator(`[data-test="add-to-cart-${this.slug(product)}"]`);
  }

  removeButton(product) {
    return this.page.locator(`[data-test="remove-${this.slug(product)}"]`);
  }

  async addToCart(product) {
    await this.addButton(product).click();
  }

  async removeFromCart(product) {
    await this.removeButton(product).click();
  }
}

module.exports = { InventoryPage };

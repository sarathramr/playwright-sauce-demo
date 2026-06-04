import { BasePage } from '../core/basePage.js';

/**
 * Cart Page Object
 * Handles shopping cart interactions for Sauce Demo
 */
export class CartPage extends BasePage {
  // Locators
  get pageTitle() {
    return this.page.locator('[data-test="title"]');
  }

  get cartItems() {
    return this.page.locator('.cart_item');
  }

  get continueShoppingButton() {
    return this.page.locator('#continue-shopping');
  }

  get checkoutButton() {
    return this.page.locator('#checkout');
  }

  get cartBadge() {
    return this.page.locator('.shopping_cart_badge');
  }

  /**
   * Wait for cart page to load
   */
  async waitForCartPage() {
    this.logger.step('Waiting for cart page to load');
    await this.waitActions.waitForURL(/cart/);
    await this.waitActions.waitForVisible(this.checkoutButton);
    this.logger.info('Cart page loaded');
  }

  /**
   * Get number of items in cart
   * @returns {Promise<number>} Count of items
   */
  async getCartItemCount() {
    const count = await this.elementActions.getCount(this.cartItems);
    this.logger.debug(`Found ${count} items in cart`);
    return count;
  }

  /**
   * Get cart item by name
   * @param {string} itemName - Name of the item
   * @returns {Locator} Item locator
   */
  getCartItemByName(itemName) {
    return this.cartItems.filter({
      hasText: itemName,
    });
  }

  /**
   * Get quantity input for specific item
   * @param {string} itemName - Name of the item
   * @returns {Locator} Quantity input locator
   */
  getQuantityInput(itemName) {
    return this.getCartItemByName(itemName).locator('[data-test*="quantity"]');
  }

  /**
   * Get remove button for specific item
   * @param {string} itemName - Name of the item
   * @returns {Locator} Remove button locator
   */
  getRemoveButton(itemName) {
    return this.getCartItemByName(itemName).locator('[data-test*="remove"]');
  }

  /**
   * Remove item from cart
   * @param {string} itemName - Name of the item
   */
  async removeItem(itemName) {
    this.logger.step(`Removing item from cart: ${itemName}`);
    const removeButton = this.getRemoveButton(itemName);
    await this.elementActions.click(removeButton);
    this.logger.info(`${itemName} removed from cart`);
  }

  /**
   * Change item quantity
   * @param {string} itemName - Name of the item
   * @param {number} quantity - New quantity
   */
  async changeQuantity(itemName, quantity) {
    this.logger.step(`Changing quantity for ${itemName} to ${quantity}`);
    const quantityInput = this.getQuantityInput(itemName);

    // Clear and fill new quantity
    await this.elementActions.clear(quantityInput);
    await this.elementActions.type(quantityInput, String(quantity), false);

    this.logger.info(`Quantity updated to ${quantity}`);
  }

  /**
   * Get item price
   * @param {string} itemName - Name of the item
   * @returns {Promise<string>} Item price
   */
  async getItemPrice(itemName) {
    const price = await this.getCartItemByName(itemName)
      .locator('.inventory_item_price')
      .textContent();

    this.logger.debug(`Item price: ${price}`);
    return price;
  }

  /**
   * Get all cart item names
   * @returns {Promise<string[]>} Array of item names
   */
  async getCartItemNames() {
    const itemNames = [];
    const count = await this.getCartItemCount();

    for (let i = 0; i < count; i++) {
      const name = await this.cartItems
        .nth(i)
        .locator('.inventory_item_name')
        .textContent();
      itemNames.push(name.trim());
    }

    this.logger.debug(`Cart contains ${itemNames.length} items`);
    return itemNames;
  }

  /**
   * Continue shopping (go back to inventory)
   */
  async continueShopping() {
    this.logger.step('Continuing shopping');
    await this.elementActions.click(this.continueShoppingButton);
    await this.waitActions.waitForURL(/inventory/);
    this.logger.info('Navigated back to inventory');
  }

  /**
   * Proceed to checkout
   */
  async checkout() {
    this.logger.step('Proceeding to checkout');
    await this.elementActions.click(this.checkoutButton);
    await this.waitActions.waitForURL(/checkout-step-one/);
    this.logger.info('Navigated to checkout page');
  }

  /**
   * Check if cart is empty
   * @returns {Promise<boolean>} True if cart is empty
   */
  async isCartEmpty() {
    const itemCount = await this.getCartItemCount();
    const isEmpty = itemCount === 0;
    this.logger.debug(`Cart empty: ${isEmpty}`);
    return isEmpty;
  }
}

export default CartPage;

import { BasePage } from '../core/basePage.js';

/**
 * Inventory Page Object
 * Handles product inventory interactions for Sauce Demo
 */
export class InventoryPage extends BasePage {
  // Top-level locators
  get pageTitle() {
    return this.page.locator('[data-test="title"]');
  }

  get sidebarMenu() {
    return this.page.locator('#react-burger-menu-btn');
  }

  get logoutLink() {
    return this.page.locator('#logout_sidebar_link');
  }

  get cartIcon() {
    return this.page.locator('.shopping_cart_link');
  }

  get cartBadge() {
    return this.page.locator('.shopping_cart_badge');
  }

  // Inventory items locators
  get inventoryContainer() {
    return this.page.locator('.inventory_container');
  }

  get inventoryItems() {
    return this.page.locator('.inventory_item');
  }

  get sortDropdown() {
    return this.page.locator('[data-test="product_sort_container"]');
  }

  get filterButton() {
    return this.page.locator('[data-test="filter_button"]');
  }

  /**
   * Wait for inventory page to load
   */
  async waitForInventoryPage() {
    this.logger.step('Waiting for inventory page to load');
    await this.waitActions.waitForVisible(this.inventoryContainer);
    this.logger.info('Inventory page loaded');
  }

  /**
   * Get number of inventory items
   * @returns {Promise<number>} Count of items
   */
  async getItemCount() {
    const count = await this.elementActions.getCount(this.inventoryItems);
    this.logger.debug(`Found ${count} inventory items`);
    return count;
  }

  /**
   * Get inventory item by name
   * @param {string} itemName - Name of the item
   * @returns {Locator} Item locator
   */
  getItemByName(itemName) {
    return this.inventoryItems.filter({
      hasText: itemName,
    });
  }

  /**
   * Get add to cart button for specific item
   * @param {string} itemName - Name of the item
   * @returns {Locator} Add button locator
   */
  getAddToCartButton(itemName) {
    return this.getItemByName(itemName).locator('[data-test*="add-to-cart"]');
  }

  /**
   * Get remove button for specific item
   * @param {string} itemName - Name of the item
   * @returns {Locator} Remove button locator
   */
  getRemoveButton(itemName) {
    return this.getItemByName(itemName).locator('[data-test*="remove"]');
  }

  /**
   * Add item to cart by name
   * @param {string} itemName - Name of the item
   */
  async addToCart(itemName) {
    this.logger.step(`Adding item to cart: ${itemName}`);
    const addButton = this.getAddToCartButton(itemName);
    await this.elementActions.click(addButton);
    this.logger.info(`${itemName} added to cart`);
  }

  /**
   * Add multiple items to cart
   * @param {string[]} itemNames - Array of item names
   */
  async addMultipleToCart(itemNames) {
    this.logger.step(`Adding ${itemNames.length} items to cart`);
    for (const itemName of itemNames) {
      await this.addToCart(itemName);
    }
    this.logger.info('All items added to cart');
  }

  /**
   * Remove item from cart by name
   * @param {string} itemName - Name of the item
   */
  async removeFromCart(itemName) {
    this.logger.step(`Removing item from cart: ${itemName}`);
    const removeButton = this.getRemoveButton(itemName);
    await this.elementActions.click(removeButton);
    this.logger.info(`${itemName} removed from cart`);
  }

  /**
   * Sort items by criteria
   * @param {string} sortOption - Sort option (az, za, lohi, hilo)
   */
  async sortItems(sortOption) {
    this.logger.step(`Sorting items by: ${sortOption}`);
    await this.dropdownActions.selectByValue(this.sortDropdown, sortOption);
    this.logger.info('Items sorted');
  }

  /**
   * Get cart badge count
   * @returns {Promise<number>} Number of items in cart
   */
  async getCartItemCount() {
    if (await this.elementActions.isVisible(this.cartBadge)) {
      const text = await this.elementActions.getText(this.cartBadge);
      return parseInt(text, 10);
    }
    return 0;
  }

  /**
   * Click on cart icon to go to cart
   */
  async goToCart() {
    this.logger.step('Going to cart');
    await this.elementActions.click(this.cartIcon);
    await this.waitActions.waitForURL(/cart/);
    this.logger.info('Navigated to cart');
  }

  /**
   * Open sidebar menu
   */
  async openSidebarMenu() {
    this.logger.step('Opening sidebar menu');
    await this.elementActions.click(this.sidebarMenu);
    await this.waitActions.waitForVisible(this.logoutLink);
    this.logger.info('Sidebar menu opened');
  }

  /**
   * Logout from application
   */
  async logout() {
    this.logger.step('Logging out');
    await this.openSidebarMenu();
    await this.elementActions.click(this.logoutLink);
    await this.waitActions.waitForURL(/.*/, 30000); // Wait for redirect
    this.logger.info('Logged out successfully');
  }

  /**
   * Get all item names on current page
   * @returns {Promise<string[]>} Array of item names
   */
  async getItemNames() {
    const itemNames = [];
    const items = await this.inventoryItems.count();

    for (let i = 0; i < items; i++) {
      const name = await this.inventoryItems
        .nth(i)
        .locator('.inventory_item_name')
        .textContent();
      itemNames.push(name.trim());
    }

    this.logger.debug(`Retrieved ${itemNames.length} item names`);
    return itemNames;
  }

  /**
   * Get item price by name
   * @param {string} itemName - Name of the item
   * @returns {Promise<string>} Item price
   */
  async getItemPrice(itemName) {
    const price = await this.getItemByName(itemName)
      .locator('.inventory_item_price')
      .textContent();

    this.logger.debug(`Item price: ${price}`);
    return price;
  }

  /**
   * Check if item is in cart (has Remove button)
   * @param {string} itemName - Name of the item
   * @returns {Promise<boolean>} True if item is in cart
   */
  async isItemInCart(itemName) {
    const removeButton = this.getRemoveButton(itemName);
    return await this.elementActions.isVisible(removeButton);
  }
}

export default InventoryPage;

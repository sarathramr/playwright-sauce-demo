import { BasePage } from '../core/basePage.js';

/**
 * Header Component
 * Reusable header interactions
 */
export class HeaderComponent extends BasePage {
  // Locators
  get cartIcon() {
    return this.page.locator('.shopping_cart_link');
  }

  get cartBadge() {
    return this.page.locator('.shopping_cart_badge');
  }

  get sidebarMenuButton() {
    return this.page.locator('#react-burger-menu-btn');
  }

  get logoutLink() {
    return this.page.locator('#logout_sidebar_link');
  }

  get sidebarMenu() {
    return this.page.locator('.bm-menu');
  }

  /**
   * Get number of items in cart
   * @returns {Promise<number>} Item count
   */
  async getCartItemCount() {
    if (await this.elementActions.isVisible(this.cartBadge)) {
      const text = await this.elementActions.getText(this.cartBadge);
      return parseInt(text, 10);
    }
    return 0;
  }

  /**
   * Open shopping cart
   */
  async openCart() {
    this.logger.step('Opening shopping cart');
    await this.elementActions.click(this.cartIcon);
    await this.waitActions.waitForURL(/cart/);
    this.logger.info('Shopping cart opened');
  }

  /**
   * Open sidebar menu
   */
  async openMenu() {
    this.logger.step('Opening sidebar menu');
    await this.elementActions.click(this.sidebarMenuButton);
    await this.waitActions.waitForVisible(this.sidebarMenu);
    this.logger.info('Sidebar menu opened');
  }

  /**
   * Logout from application
   */
  async logout() {
    this.logger.step('Logging out');
    await this.openMenu();
    await this.elementActions.click(this.logoutLink);
    await this.waitActions.waitForURL(/.*/, 30000);
    this.logger.info('Logged out successfully');
  }

  /**
   * Check if cart icon is visible
   * @returns {Promise<boolean>} True if visible
   */
  async isCartIconVisible() {
    return await this.elementActions.isVisible(this.cartIcon);
  }
}

export default HeaderComponent;

import { BasePage } from '../core/basePage.js';

/**
 * Checkout Page Object
 * Handles checkout flow interactions for Sauce Demo
 */
export class CheckoutPage extends BasePage {
  // Step 1 - Personal Information
  get firstNameInput() {
    return this.page.locator('[data-test="firstName"]');
  }

  get lastNameInput() {
    return this.page.locator('[data-test="lastName"]');
  }

  get postalCodeInput() {
    return this.page.locator('[data-test="postalCode"]');
  }

  get continueButton() {
    return this.page.locator('#continue');
  }

  get cancelButton() {
    return this.page.locator('#cancel');
  }

  get errorMessage() {
    return this.page.locator('[data-test="error"]');
  }

  get errorButton() {
    return this.page.locator('[data-test="error-button"]');
  }

  // Step 2 - Overview
  get overviewContainer() {
    return this.page.locator('.checkout_summary_container');
  }

  get finishButton() {
    return this.page.locator('#finish');
  }

  get summaryTotal() {
    return this.page.locator('[data-test="total-label"]');
  }

  // Complete page
  get completeHeader() {
    return this.page.locator('[data-test="complete-header"]');
  }

  get backButton() {
    return this.page.locator('#back-to-products');
  }

  /**
   * Wait for checkout step 1 page
   */
  async waitForCheckoutStep1() {
    this.logger.step('Waiting for checkout step 1');
    await this.waitActions.waitForURL(/checkout-step-one/);
    await this.waitActions.waitForVisible(this.firstNameInput);
    this.logger.info('Checkout step 1 loaded');
  }

  /**
   * Fill checkout information
   * @param {Object} info - User information
   * @param {string} info.firstName - First name
   * @param {string} info.lastName - Last name
   * @param {string} info.postalCode - Postal code
   */
  async fillCheckoutInfo(info) {
    this.logger.step('Filling checkout information');

    await this.elementActions.fill(this.firstNameInput, info.firstName);
    await this.elementActions.fill(this.lastNameInput, info.lastName);
    await this.elementActions.fill(this.postalCodeInput, info.postalCode);

    this.logger.info('Checkout information filled');
  }

  /**
   * Continue to overview page
   */
  async continueToOverview() {
    this.logger.step('Continuing to overview page');
    await this.elementActions.click(this.continueButton);
    await this.waitActions.waitForURL(/checkout-step-two/);
    this.logger.info('Navigated to overview page');
  }

  /**
   * Cancel checkout and return to cart
   */
  async cancelCheckout() {
    this.logger.step('Cancelling checkout');
    await this.elementActions.click(this.cancelButton);
    await this.waitActions.waitForURL(/cart/);
    this.logger.info('Checkout cancelled, returned to cart');
  }

  /**
   * Wait for overview page
   */
  async waitForOverview() {
    this.logger.step('Waiting for overview page');
    await this.waitActions.waitForURL(/checkout-step-two/);
    await this.waitActions.waitForVisible(this.overviewContainer);
    this.logger.info('Overview page loaded');
  }

  /**
   * Get order total
   * @returns {Promise<string>} Total amount
   */
  async getOrderTotal() {
    const total = await this.elementActions.getText(this.summaryTotal);
    this.logger.debug(`Order total: ${total}`);
    return total;
  }

  /**
   * Finish checkout
   */
  async finishCheckout() {
    this.logger.step('Finishing checkout');
    await this.elementActions.click(this.finishButton);
    await this.waitActions.waitForURL(/checkout-complete/);
    this.logger.info('Checkout completed');
  }

  /**
   * Wait for completion page
   */
  async waitForCompletionPage() {
    this.logger.step('Waiting for order completion page');
    await this.waitActions.waitForURL(/checkout-complete/);
    await this.waitActions.waitForVisible(this.completeHeader);
    this.logger.info('Order completion page loaded');
  }

  /**
   * Check if order is completed successfully
   * @returns {Promise<boolean>} True if completion message is visible
   */
  async isOrderCompleted() {
    const isVisible = await this.elementActions.isVisible(this.completeHeader);
    this.logger.debug(`Order completed: ${isVisible}`);
    return isVisible;
  }

  /**
   * Back to products from completion page
   */
  async backToProducts() {
    this.logger.step('Going back to products');
    await this.elementActions.click(this.backButton);
    await this.waitActions.waitForURL(/inventory/);
    this.logger.info('Returned to products page');
  }

  /**
   * Get error message
   * @returns {Promise<string>} Error message text
   */
  async getErrorMessage() {
    if (await this.elementActions.isVisible(this.errorMessage)) {
      return await this.elementActions.getText(this.errorMessage);
    }
    return '';
  }

  /**
   * Check if error is displayed
   * @returns {Promise<boolean>} True if error visible
   */
  async isErrorDisplayed() {
    return await this.elementActions.isVisible(this.errorMessage);
  }

  /**
   * Dismiss error message
   */
  async dismissError() {
    if (await this.elementActions.isVisible(this.errorButton)) {
      await this.elementActions.click(this.errorButton);
      this.logger.info('Error dismissed');
    }
  }
}

export default CheckoutPage;

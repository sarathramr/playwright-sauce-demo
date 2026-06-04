import { BasePage } from '../core/basePage.js';

/**
 * Login Page Object
 * Handles login page interactions for Sauce Demo
 */
export class LoginPage extends BasePage {
  // Locators
  get usernameInput() {
    return this.page.locator('#user-name');
  }

  get passwordInput() {
    return this.page.locator('#password');
  }

  get loginButton() {
    return this.page.locator('#login-button');
  }

  get errorMessage() {
    return this.page.locator('[data-test="error"]');
  }

  get errorButton() {
    return this.page.locator('[data-test="error-button"]');
  }

  /**
   * Navigate to login page
   */
  async navigateToLogin() {
    await this.navigateToBase();
    await this.waitActions.waitForVisible(this.loginButton);
  }

  /**
   * Perform login with provided credentials
   * @param {string} username - Username
   * @param {string} password - Password
   */
  async login(username, password) {
    this.logger.step(`Logging in as user: ${username}`);

    await this.elementActions.fill(this.usernameInput, username);
    await this.elementActions.fill(this.passwordInput, password);
    await this.elementActions.click(this.loginButton);

    this.logger.info('Login button clicked, waiting for navigation...');
  }

  /**
   * Perform login and wait for products page
   * @param {string} username - Username
   * @param {string} password - Password
   */
  async loginAndWaitForInventory(username, password) {
    await this.login(username, password);
    await this.waitActions.waitForURL(/inventory/);
  }

  /**
   * Check if login is successful by verifying inventory page is loaded
   * @returns {Promise<boolean>} True if login successful
   */
  async isLoginSuccessful() {
    try {
      const inventoryContainer = this.page.locator('.inventory_container');
      return await this.elementActions.isVisible(inventoryContainer);
    } catch {
      return false;
    }
  }

  /**
   * Get error message text
   * @returns {Promise<string>} Error message
   */
  async getErrorMessage() {
    if (await this.elementActions.isVisible(this.errorMessage)) {
      return await this.elementActions.getText(this.errorMessage);
    }
    return '';
  }

  /**
   * Check if error message is displayed
   * @returns {Promise<boolean>} True if error message visible
   */
  async isErrorMessageDisplayed() {
    return await this.elementActions.isVisible(this.errorMessage);
  }

  /**
   * Dismiss error message
   */
  async dismissError() {
    if (await this.elementActions.isVisible(this.errorButton)) {
      await this.elementActions.click(this.errorButton);
      this.logger.info('Error message dismissed');
    }
  }

  /**
   * Get login button state
   * @returns {Promise<boolean>} True if login button is enabled
   */
  async isLoginButtonEnabled() {
    return await this.elementActions.isEnabled(this.loginButton);
  }

  /**
   * Clear login form
   */
  async clearForm() {
    await this.elementActions.clear(this.usernameInput);
    await this.elementActions.clear(this.passwordInput);
    this.logger.info('Login form cleared');
  }
}

export default LoginPage;

import { createLogger } from '../utils/logger.js';
import UserFactory from '../factories/userFactory.js';

/**
 * User Service
 * Provides high-level user operations and authentication
 */
export class UserService {
  constructor(loginPage) {
    this.loginPage = loginPage;
    this.logger = createLogger('UserService');
  }

  /**
   * Login with standard user
   * @returns {Promise<void>}
   */
  async loginAsStandardUser() {
    const user = UserFactory.getStandardUser();
    this.logger.step(`Logging in as standard user: ${user.username}`);

    await this.loginPage.navigateToLogin();
    await this.loginPage.loginAndWaitForInventory(user.username, user.password);

    this.logger.info('Standard user logged in successfully');
  }

  /**
   * Login with specific user credentials
   * @param {string} username - Username
   * @param {string} password - Password
   * @returns {Promise<void>}
   */
  async login(username, password) {
    this.logger.step(`Logging in with username: ${username}`);

    await this.loginPage.navigateToLogin();
    await this.loginPage.loginAndWaitForInventory(username, password);

    this.logger.info('User logged in successfully');
  }

  /**
   * Login with locked user
   * @returns {Promise<void>}
   */
  async loginAsLockedUser() {
    const user = UserFactory.getLockedUser();
    this.logger.step(`Attempting login with locked user: ${user.username}`);

    await this.loginPage.navigateToLogin();
    await this.loginPage.login(user.username, user.password);

    const errorMsg = await this.loginPage.getErrorMessage();
    this.logger.info(`Locked user error: ${errorMsg}`);
  }

  /**
   * Verify login failure with error message
   * @returns {Promise<string>} Error message
   */
  async getLoginError() {
    return await this.loginPage.getErrorMessage();
  }

  /**
   * Check if login failed
   * @returns {Promise<boolean>} True if error message is displayed
   */
  async isLoginFailed() {
    return await this.loginPage.isErrorMessageDisplayed();
  }

  /**
   * Verify successful login
   * @returns {Promise<boolean>} True if login successful
   */
  async isLoginSuccessful() {
    return await this.loginPage.isLoginSuccessful();
  }
}

export default UserService;

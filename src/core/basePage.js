import { ElementActions } from '../wrappers/elementActions.js';
import { WaitActions } from '../wrappers/waitActions.js';
import { DropdownActions } from '../wrappers/dropdownActions.js';
import { createLogger } from '../utils/logger.js';
import { ScreenshotUtil } from '../utils/exceptionUtil.js';

/**
 * Base Page Class
 * Provides common functionality for all page objects
 * Implements Page Object Model (POM) pattern
 */
export class BasePage {
  constructor(page) {
    this.page = page;
    this.logger = createLogger(this.constructor.name);

    // Initialize action wrappers
    this.elementActions = new ElementActions(page);
    this.waitActions = new WaitActions(page);
    this.dropdownActions = new DropdownActions(page);
  }

  /**
   * Navigate to a specific URL
   * @param {string} url - URL to navigate to
   */
  async navigate(url) {
    try {
      this.logger.step(`Navigating to: ${url}`);
      await this.page.goto(url, { waitUntil: 'networkidle' });
      this.logger.info(`Successfully navigated to ${url}`);
    } catch (error) {
      this.logger.error(`Navigation failed: ${error.message}`, error);
      throw error;
    }
  }

  /**
   * Navigate to base URL
   */
  async navigateToBase() {
    const baseURL = this.page.context().baseURL || 'https://www.saucedemo.com';
    await this.navigate(baseURL);
  }

  /**
   * Get current page URL
   * @returns {string} Current URL
   */
  getUrl() {
    return this.page.url();
  }

  /**
   * Get page title
   * @returns {Promise<string>} Page title
   */
  async getTitle() {
    const title = await this.page.title();
    this.logger.debug(`Page title: ${title}`);
    return title;
  }

  /**
   * Wait for page to load completely
   */
  async waitForPageLoad() {
    try {
      this.logger.step('Waiting for page to load');
      await this.page.waitForLoadState('networkidle');
      this.logger.info('Page loaded successfully');
    } catch (error) {
      this.logger.error(`Page load failed: ${error.message}`, error);
      throw error;
    }
  }

  /**
   * Refresh current page
   */
  async refresh() {
    try {
      this.logger.step('Refreshing page');
      await this.page.reload({ waitUntil: 'networkidle' });
      this.logger.info('Page refreshed successfully');
    } catch (error) {
      this.logger.error(`Page refresh failed: ${error.message}`, error);
      throw error;
    }
  }

  /**
   * Go back to previous page
   */
  async goBack() {
    try {
      this.logger.step('Going back to previous page');
      await this.page.goBack({ waitUntil: 'networkidle' });
      this.logger.info('Navigated back successfully');
    } catch (error) {
      this.logger.error(`Navigation back failed: ${error.message}`, error);
      throw error;
    }
  }

  /**
   * Go forward to next page
   */
  async goForward() {
    try {
      this.logger.step('Going forward to next page');
      await this.page.goForward({ waitUntil: 'networkidle' });
      this.logger.info('Navigated forward successfully');
    } catch (error) {
      this.logger.error(`Navigation forward failed: ${error.message}`, error);
      throw error;
    }
  }

  /**
   * Capture screenshot
   * @param {string} name - Screenshot name
   * @returns {Promise<string>} Screenshot path
   */
  async takeScreenshot(name) {
    try {
      const path = await ScreenshotUtil.captureScreenshot(
        this.page,
        this.constructor.name,
        name
      );
      this.logger.info(`Screenshot captured: ${path}`);
      return path;
    } catch (error) {
      this.logger.error(`Screenshot capture failed: ${error.message}`, error);
      throw error;
    }
  }

  /**
   * Execute JavaScript in page context
   * @param {string} script - JavaScript code
   * @param {any[]} args - Arguments to pass to script
   * @returns {Promise<any>} Script execution result
   */
  async evaluateScript(script, ...args) {
    try {
      this.logger.step('Executing JavaScript');
      const result = await this.page.evaluate(script, ...args);
      this.logger.debug('JavaScript executed successfully');
      return result;
    } catch (error) {
      this.logger.error(`JavaScript execution failed: ${error.message}`, error);
      throw error;
    }
  }

  /**
   * Get all cookies
   * @returns {Promise<Object[]>} Array of cookies
   */
  async getCookies() {
    try {
      const cookies = await this.page.context().cookies();
      this.logger.debug(`Retrieved ${cookies.length} cookies`);
      return cookies;
    } catch (error) {
      this.logger.error(`Failed to get cookies: ${error.message}`, error);
      throw error;
    }
  }

  /**
   * Add cookies to context
   * @param {Object[]} cookies - Array of cookies to add
   */
  async addCookies(cookies) {
    try {
      this.logger.step(`Adding ${cookies.length} cookies`);
      await this.page.context().addCookies(cookies);
      this.logger.info('Cookies added successfully');
    } catch (error) {
      this.logger.error(`Failed to add cookies: ${error.message}`, error);
      throw error;
    }
  }

  /**
   * Clear all cookies and storage
   */
  async clearBrowserData() {
    try {
      this.logger.step('Clearing browser data');
      await this.page.context().clearCookies();
      await this.page.evaluate(() => {
        localStorage.clear();
        sessionStorage.clear();
      });
      this.logger.info('Browser data cleared');
    } catch (error) {
      this.logger.error(`Failed to clear browser data: ${error.message}`, error);
      throw error;
    }
  }

  /**
   * Check if element exists on page
   * @param {Locator} locator - Element locator
   * @returns {Promise<boolean>} True if element exists
   */
  async isElementPresent(locator) {
    try {
      const count = await locator.count();
      return count > 0;
    } catch {
      return false;
    }
  }

  /**
   * Take element screenshot
   * @param {Locator} locator - Element locator
   * @param {string} elementName - Element name
   * @returns {Promise<string>} Screenshot path
   */
  async takeElementScreenshot(locator, elementName) {
    try {
      const path = await ScreenshotUtil.captureElementScreenshot(
        this.page,
        locator,
        elementName
      );
      this.logger.info(`Element screenshot captured: ${path}`);
      return path;
    } catch (error) {
      this.logger.error(`Element screenshot failed: ${error.message}`, error);
      throw error;
    }
  }
}

export default BasePage;

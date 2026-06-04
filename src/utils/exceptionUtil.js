import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/**
 * Screenshot Utility
 * Handles automatic screenshot capture on failures
 */
export class ScreenshotUtil {
  /**
   * Capture screenshot with consistent naming
   * @param {Page} page - Playwright page object
   * @param {string} testName - Name of the test
   * @param {string} reason - Reason for screenshot
   * @returns {Promise<string>} Path to saved screenshot
   */
  static async captureScreenshot(page, testName, reason = 'failure') {
    try {
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      const screenshotDir = path.join(__dirname, '../../test-results/screenshots');

      // Create directory if it doesn't exist
      if (!fs.existsSync(screenshotDir)) {
        fs.mkdirSync(screenshotDir, { recursive: true });
      }

      const fileName = `${testName}-${reason}-${timestamp}.png`;
      const filePath = path.join(screenshotDir, fileName);

      await page.screenshot({ path: filePath, fullPage: true });
      return filePath;
    } catch (error) {
      console.error('Failed to capture screenshot:', error);
      return null;
    }
  }

  /**
   * Capture screenshot of specific element
   * @param {Page} page - Playwright page object
   * @param {Locator} locator - Element to screenshot
   * @param {string} elementName - Name of element
   * @returns {Promise<string>} Path to saved screenshot
   */
  static async captureElementScreenshot(page, locator, elementName) {
    try {
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      const screenshotDir = path.join(__dirname, '../../test-results/screenshots');

      if (!fs.existsSync(screenshotDir)) {
        fs.mkdirSync(screenshotDir, { recursive: true });
      }

      const fileName = `${elementName}-${timestamp}.png`;
      const filePath = path.join(screenshotDir, fileName);

      await locator.screenshot({ path: filePath });
      return filePath;
    } catch (error) {
      console.error('Failed to capture element screenshot:', error);
      return null;
    }
  }
}

/**
 * Exception/Error Utility
 * Centralizes error handling and reporting
 */
export class ExceptionUtil {
  /**
   * Handle test failure with logging and artifacts
   * @param {Page} page - Playwright page object
   * @param {Error} error - Error object
   * @param {string} testName - Name of failing test
   * @returns {Promise<void>}
   */
  static async handleTestFailure(page, error, testName) {
    console.error(`\n❌ Test Failed: ${testName}`);
    console.error(`Error: ${error.message}`);
    console.error(`Stack: ${error.stack}`);

    // Capture page state
    try {
      const html = await page.content();
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      const htmlDir = path.join(__dirname, '../../test-results/html-dumps');

      if (!fs.existsSync(htmlDir)) {
        fs.mkdirSync(htmlDir, { recursive: true });
      }

      const fileName = `${testName}-${timestamp}.html`;
      fs.writeFileSync(path.join(htmlDir, fileName), html);
    } catch (e) {
      console.error('Failed to capture HTML:', e);
    }
  }

  /**
   * Create assertion error with detailed information
   * @param {string} message - Error message
   * @param {Object} details - Additional details
   * @returns {Error} Formatted error object
   */
  static createAssertionError(message, details = {}) {
    const error = new Error(message);
    error.name = 'AssertionError';
    error.details = details;
    return error;
  }

  /**
   * Extract meaningful error message
   * @param {Error} error - Error object
   * @returns {string} Formatted error message
   */
  static getErrorMessage(error) {
    if (error.message) {
      return error.message;
    }
    return String(error);
  }
}

export default { ScreenshotUtil, ExceptionUtil };

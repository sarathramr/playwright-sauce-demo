import { createLogger } from '../utils/logger.js';
import { TIMEOUTS, WAIT_STRATEGIES } from '../utils/constants.js';

/**
 * Wait Actions Wrapper
 * Provides robust wait strategies and synchronization methods
 */
export class WaitActions {
  constructor(page) {
    this.page = page;
    this.logger = createLogger('WaitActions');
  }

  /**
   * Wait for element to be visible
   * @param {Locator} locator - Element locator
   * @param {number} timeout - Wait timeout in ms
   */
  async waitForVisible(locator, timeout = TIMEOUTS.DEFAULT) {
    try {
      this.logger.step('Waiting for element to be visible');
      await locator.waitFor({ state: 'visible', timeout });
      this.logger.debug('Element is visible');
    } catch (error) {
      this.logger.error(`Element did not become visible: ${error.message}`, error);
      throw error;
    }
  }

  /**
   * Wait for element to be hidden
   * @param {Locator} locator - Element locator
   * @param {number} timeout - Wait timeout in ms
   */
  async waitForHidden(locator, timeout = TIMEOUTS.DEFAULT) {
    try {
      this.logger.step('Waiting for element to be hidden');
      await locator.waitFor({ state: 'hidden', timeout });
      this.logger.debug('Element is hidden');
    } catch (error) {
      this.logger.error(`Element did not become hidden: ${error.message}`, error);
      throw error;
    }
  }

  /**
   * Wait for element to be attached to DOM
   * @param {Locator} locator - Element locator
   * @param {number} timeout - Wait timeout in ms
   */
  async waitForAttached(locator, timeout = TIMEOUTS.DEFAULT) {
    try {
      this.logger.step('Waiting for element to be attached');
      await locator.waitFor({ state: 'attached', timeout });
      this.logger.debug('Element is attached');
    } catch (error) {
      this.logger.error(`Element did not attach: ${error.message}`, error);
      throw error;
    }
  }

  /**
   * Wait for element to be enabled
   * @param {Locator} locator - Element locator
   * @param {number} timeout - Wait timeout in ms
   */
  async waitForEnabled(locator, timeout = TIMEOUTS.DEFAULT) {
    try {
      this.logger.step('Waiting for element to be enabled');
      await locator.isEnabled();
      this.logger.debug('Element is enabled');
    } catch (error) {
      this.logger.error(`Element did not become enabled: ${error.message}`, error);
      throw error;
    }
  }

  /**
   * Wait for text to appear in element
   * @param {Locator} locator - Element locator
   * @param {string} text - Text to wait for
   * @param {number} timeout - Wait timeout in ms
   */
  async waitForText(locator, text, timeout = TIMEOUTS.DEFAULT) {
    try {
      this.logger.step(`Waiting for text "${text}"`);
      await locator.waitFor({ timeout });
      const element = await locator.textContent();
      if (!element?.includes(text)) {
        throw new Error(`Text "${text}" not found`);
      }
      this.logger.debug('Text found');
    } catch (error) {
      this.logger.error(`Text did not appear: ${error.message}`, error);
      throw error;
    }
  }

  /**
   * Wait for URL to match pattern
   * @param {string|RegExp} urlPattern - URL pattern to match
   * @param {number} timeout - Wait timeout in ms
   */
  async waitForURL(urlPattern, timeout = TIMEOUTS.NAVIGATION) {
    try {
      this.logger.step(`Waiting for URL: ${urlPattern}`);
      await this.page.waitForURL(urlPattern, { timeout });
      this.logger.debug('URL matched');
    } catch (error) {
      this.logger.error(`URL did not match: ${error.message}`, error);
      throw error;
    }
  }

  /**
   * Wait for navigation to complete
   * @param {Function} action - Action that triggers navigation
   * @param {number} timeout - Wait timeout in ms
   */
  async waitForNavigation(action, timeout = TIMEOUTS.NAVIGATION) {
    try {
      this.logger.step('Waiting for navigation');
      await Promise.all([
        this.page.waitForLoadState('networkidle', { timeout }),
        action(),
      ]);
      this.logger.debug('Navigation completed');
    } catch (error) {
      this.logger.error(`Navigation did not complete: ${error.message}`, error);
      throw error;
    }
  }

  /**
   * Wait for load state
   * @param {string} state - Load state (load, domcontentloaded, networkidle)
   * @param {number} timeout - Wait timeout in ms
   */
  async waitForLoadState(state = 'networkidle', timeout = TIMEOUTS.NAVIGATION) {
    try {
      this.logger.step(`Waiting for load state: ${state}`);
      await this.page.waitForLoadState(state, { timeout });
      this.logger.debug(`Load state achieved: ${state}`);
    } catch (error) {
      this.logger.error(`Load state not achieved: ${error.message}`, error);
      throw error;
    }
  }

  /**
   * Wait for function to return true
   * @param {Function} callback - Function to evaluate
   * @param {number} timeout - Wait timeout in ms
   */
  async waitForCondition(callback, timeout = TIMEOUTS.DEFAULT) {
    try {
      this.logger.step('Waiting for condition');
      const startTime = Date.now();

      while (Date.now() - startTime < timeout) {
        if (await callback()) {
          this.logger.debug('Condition satisfied');
          return;
        }
        await this.page.waitForTimeout(100);
      }

      throw new Error('Condition not satisfied within timeout');
    } catch (error) {
      this.logger.error(`Condition not satisfied: ${error.message}`, error);
      throw error;
    }
  }

  /**
   * Wait for specific time (use sparingly)
   * @param {number} ms - Milliseconds to wait
   */
  async waitForTime(ms) {
    this.logger.debug(`Waiting for ${ms}ms`);
    await this.page.waitForTimeout(ms);
  }

  /**
   * Wait for multiple elements
   * @param {Locator} locator - Element locator
   * @param {number} count - Expected count
   * @param {number} timeout - Wait timeout in ms
   */
  async waitForElementCount(locator, count, timeout = TIMEOUTS.DEFAULT) {
    try {
      this.logger.step(`Waiting for ${count} elements`);
      await this.page.waitForFunction(
        async () => {
          return (await locator.count()) === count;
        },
        { timeout }
      );
      this.logger.debug(`Found ${count} elements`);
    } catch (error) {
      this.logger.error(`Did not find expected element count: ${error.message}`, error);
      throw error;
    }
  }
}

export default WaitActions;

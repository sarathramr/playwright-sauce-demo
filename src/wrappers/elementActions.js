import { createLogger } from '../utils/logger.js';
import { TIMEOUTS } from '../utils/constants.js';

/**
 * Element Actions Wrapper
 * Provides robust wrapper methods for common UI interactions
 */
export class ElementActions {
  constructor(page) {
    this.page = page;
    this.logger = createLogger('ElementActions');
    this.timeout = TIMEOUTS.DEFAULT;
  }

  /**
   * Click on an element with wait for readiness
   * @param {Locator} locator - Element locator
   * @param {Object} options - Click options
   */
  async click(locator, options = {}) {
    try {
      this.logger.step(`Clicking on element`);
      await locator.waitFor({ state: 'visible', timeout: this.timeout });
      await locator.click(options);
      this.logger.debug('Element clicked successfully');
    } catch (error) {
      this.logger.error(`Failed to click element: ${error.message}`, error);
      throw error;
    }
  }

  /**
   * Double-click on an element
   * @param {Locator} locator - Element locator
   */
  async doubleClick(locator, options = {}) {
    try {
      this.logger.step('Double-clicking element');
      await locator.waitFor({ state: 'visible', timeout: this.timeout });
      await locator.dblclick(options);
      this.logger.debug('Element double-clicked successfully');
    } catch (error) {
      this.logger.error(`Failed to double-click element: ${error.message}`, error);
      throw error;
    }
  }

  /**
   * Right-click on an element
   * @param {Locator} locator - Element locator
   */
  async rightClick(locator, options = {}) {
    try {
      this.logger.step('Right-clicking element');
      await locator.waitFor({ state: 'visible', timeout: this.timeout });
      await locator.click({ button: 'right', ...options });
      this.logger.debug('Element right-clicked successfully');
    } catch (error) {
      this.logger.error(`Failed to right-click element: ${error.message}`, error);
      throw error;
    }
  }

  /**
   * Type text into an input field with clear
   * @param {Locator} locator - Input element locator
   * @param {string} text - Text to type
   * @param {boolean} clearFirst - Clear field before typing
   */
  async type(locator, text, clearFirst = true) {
    try {
      this.logger.step(`Typing text: "${text}"`);
      await locator.waitFor({ state: 'visible', timeout: this.timeout });

      if (clearFirst) {
        await locator.clear();
      }

      await locator.type(text, { delay: 50 });
      this.logger.debug('Text typed successfully');
    } catch (error) {
      this.logger.error(`Failed to type text: ${error.message}`, error);
      throw error;
    }
  }

  /**
   * Fill input field (alternative to type)
   * @param {Locator} locator - Input element locator
   * @param {string} value - Value to fill
   */
  async fill(locator, value) {
    try {
      this.logger.step(`Filling field with value: "${value}"`);
      await locator.waitFor({ state: 'visible', timeout: this.timeout });
      await locator.fill(value);
      this.logger.debug('Field filled successfully');
    } catch (error) {
      this.logger.error(`Failed to fill field: ${error.message}`, error);
      throw error;
    }
  }

  /**
   * Clear input field
   * @param {Locator} locator - Input element locator
   */
  async clear(locator) {
    try {
      this.logger.step('Clearing field');
      await locator.waitFor({ state: 'visible', timeout: this.timeout });
      await locator.clear();
      this.logger.debug('Field cleared successfully');
    } catch (error) {
      this.logger.error(`Failed to clear field: ${error.message}`, error);
      throw error;
    }
  }

  /**
   * Select option from dropdown by value or text
   * @param {Locator} locator - Select element locator
   * @param {string} optionValue - Option value or text
   */
  async selectOption(locator, optionValue) {
    try {
      this.logger.step(`Selecting option: "${optionValue}"`);
      await locator.waitFor({ state: 'visible', timeout: this.timeout });
      await locator.selectOption(optionValue);
      this.logger.debug('Option selected successfully');
    } catch (error) {
      this.logger.error(`Failed to select option: ${error.message}`, error);
      throw error;
    }
  }

  /**
   * Get text content of an element
   * @param {Locator} locator - Element locator
   * @returns {Promise<string>} Element text content
   */
  async getText(locator) {
    try {
      await locator.waitFor({ state: 'visible', timeout: this.timeout });
      const text = await locator.textContent();
      this.logger.debug(`Retrieved text: "${text}"`);
      return text?.trim() || '';
    } catch (error) {
      this.logger.error(`Failed to get text: ${error.message}`, error);
      throw error;
    }
  }

  /**
   * Get attribute value of an element
   * @param {Locator} locator - Element locator
   * @param {string} attributeName - Attribute name
   * @returns {Promise<string>} Attribute value
   */
  async getAttribute(locator, attributeName) {
    try {
      await locator.waitFor({ state: 'visible', timeout: this.timeout });
      const value = await locator.getAttribute(attributeName);
      this.logger.debug(`Retrieved attribute ${attributeName}: "${value}"`);
      return value || '';
    } catch (error) {
      this.logger.error(`Failed to get attribute: ${error.message}`, error);
      throw error;
    }
  }

  /**
   * Check if element is visible
   * @param {Locator} locator - Element locator
   * @returns {Promise<boolean>} True if visible
   */
  async isVisible(locator) {
    try {
      const visible = await locator.isVisible();
      this.logger.debug(`Element visibility: ${visible}`);
      return visible;
    } catch (error) {
      this.logger.debug(`Element not visible: ${error.message}`);
      return false;
    }
  }

  /**
   * Check if element is enabled
   * @param {Locator} locator - Element locator
   * @returns {Promise<boolean>} True if enabled
   */
  async isEnabled(locator) {
    try {
      const enabled = await locator.isEnabled();
      this.logger.debug(`Element enabled: ${enabled}`);
      return enabled;
    } catch (error) {
      this.logger.debug(`Element not enabled: ${error.message}`);
      return false;
    }
  }

  /**
   * Check if element is checked (for checkboxes/radio buttons)
   * @param {Locator} locator - Element locator
   * @returns {Promise<boolean>} True if checked
   */
  async isChecked(locator) {
    try {
      const checked = await locator.isChecked();
      this.logger.debug(`Element checked: ${checked}`);
      return checked;
    } catch (error) {
      this.logger.debug(`Failed to check element state: ${error.message}`);
      return false;
    }
  }

  /**
   * Hover over an element
   * @param {Locator} locator - Element locator
   */
  async hover(locator) {
    try {
      this.logger.step('Hovering over element');
      await locator.waitFor({ state: 'visible', timeout: this.timeout });
      await locator.hover();
      this.logger.debug('Element hovered successfully');
    } catch (error) {
      this.logger.error(`Failed to hover: ${error.message}`, error);
      throw error;
    }
  }

  /**
   * Focus on an element
   * @param {Locator} locator - Element locator
   */
  async focus(locator) {
    try {
      this.logger.step('Focusing on element');
      await locator.waitFor({ state: 'visible', timeout: this.timeout });
      await locator.focus();
      this.logger.debug('Element focused successfully');
    } catch (error) {
      this.logger.error(`Failed to focus: ${error.message}`, error);
      throw error;
    }
  }

  /**
   * Press key on focused element
   * @param {Locator} locator - Element locator
   * @param {string} key - Key to press
   */
  async pressKey(locator, key) {
    try {
      this.logger.step(`Pressing key: ${key}`);
      await locator.focus();
      await locator.press(key);
      this.logger.debug(`Key pressed successfully: ${key}`);
    } catch (error) {
      this.logger.error(`Failed to press key: ${error.message}`, error);
      throw error;
    }
  }

  /**
   * Scroll element into view
   * @param {Locator} locator - Element locator
   */
  async scrollIntoView(locator) {
    try {
      this.logger.step('Scrolling element into view');
      await locator.scrollIntoViewIfNeeded();
      this.logger.debug('Element scrolled into view');
    } catch (error) {
      this.logger.error(`Failed to scroll: ${error.message}`, error);
      throw error;
    }
  }

  /**
   * Get count of matching elements
   * @param {Locator} locator - Element locator
   * @returns {Promise<number>} Count of elements
   */
  async getCount(locator) {
    try {
      const count = await locator.count();
      this.logger.debug(`Element count: ${count}`);
      return count;
    } catch (error) {
      this.logger.error(`Failed to get count: ${error.message}`, error);
      throw error;
    }
  }
}

export default ElementActions;

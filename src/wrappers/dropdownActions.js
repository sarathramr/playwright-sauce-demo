import { createLogger } from '../utils/logger.js';

/**
 * Dropdown Actions Wrapper
 * Specialized wrapper for dropdown interactions
 */
export class DropdownActions {
  constructor(page) {
    this.page = page;
    this.logger = createLogger('DropdownActions');
  }

  /**
   * Select option from dropdown by value
   * @param {Locator} selectLocator - Select element locator
   * @param {string} value - Option value to select
   */
  async selectByValue(selectLocator, value) {
    try {
      this.logger.step(`Selecting option by value: ${value}`);
      await selectLocator.selectOption(value);
      this.logger.debug('Option selected by value');
    } catch (error) {
      this.logger.error(`Failed to select by value: ${error.message}`, error);
      throw error;
    }
  }

  /**
   * Select option from dropdown by visible text
   * @param {Locator} selectLocator - Select element locator
   * @param {string} text - Option text to select
   */
  async selectByText(selectLocator, text) {
    try {
      this.logger.step(`Selecting option by text: ${text}`);
      const option = selectLocator.locator(`option:has-text("${text}")`);
      const value = await option.getAttribute('value');
      await selectLocator.selectOption(value);
      this.logger.debug('Option selected by text');
    } catch (error) {
      this.logger.error(`Failed to select by text: ${error.message}`, error);
      throw error;
    }
  }

  /**
   * Select option from custom dropdown (not native select)
   * @param {Locator} dropdownTrigger - Dropdown trigger button/div
   * @param {Locator} optionLocator - Individual option locator
   * @param {string} optionText - Text of option to select
   */
  async selectFromCustomDropdown(dropdownTrigger, optionLocator, optionText) {
    try {
      this.logger.step(`Selecting custom dropdown option: ${optionText}`);

      // Click dropdown to open
      await dropdownTrigger.click();
      await this.page.waitForTimeout(300); // Wait for animation

      // Select the option
      const option = optionLocator.filter({ hasText: optionText });
      await option.click();

      this.logger.debug('Custom dropdown option selected');
    } catch (error) {
      this.logger.error(`Failed to select custom dropdown option: ${error.message}`, error);
      throw error;
    }
  }

  /**
   * Get all options from dropdown
   * @param {Locator} selectLocator - Select element locator
   * @returns {Promise<string[]>} Array of option values
   */
  async getAllOptions(selectLocator) {
    try {
      this.logger.step('Fetching all dropdown options');
      const options = await selectLocator.locator('option').allTextContents();
      this.logger.debug(`Found ${options.length} options`);
      return options;
    } catch (error) {
      this.logger.error(`Failed to get options: ${error.message}`, error);
      throw error;
    }
  }

  /**
   * Get currently selected option
   * @param {Locator} selectLocator - Select element locator
   * @returns {Promise<string>} Selected option value
   */
  async getSelectedOption(selectLocator) {
    try {
      const selectedValue = await selectLocator.inputValue();
      const selectedText = await selectLocator
        .locator(`option[value="${selectedValue}"]`)
        .textContent();

      this.logger.debug(`Current selection: ${selectedText}`);
      return selectedText;
    } catch (error) {
      this.logger.error(`Failed to get selected option: ${error.message}`, error);
      throw error;
    }
  }

  /**
   * Check if option exists in dropdown
   * @param {Locator} selectLocator - Select element locator
   * @param {string} optionValue - Option value to check
   * @returns {Promise<boolean>} True if option exists
   */
  async hasOption(selectLocator, optionValue) {
    try {
      const option = selectLocator.locator(`option[value="${optionValue}"]`);
      const exists = await option.isVisible();
      this.logger.debug(`Option "${optionValue}" exists: ${exists}`);
      return exists;
    } catch (error) {
      this.logger.debug(`Failed to check option existence: ${error.message}`);
      return false;
    }
  }
}

export default DropdownActions;

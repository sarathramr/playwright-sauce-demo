import { BasePage } from '../core/basePage.js';

/**
 * Footer Component
 * Reusable footer interactions
 */
export class FooterComponent extends BasePage {
  // Locators
  get footerContainer() {
    return this.page.locator('footer');
  }

  get twitterLink() {
    return this.page.locator('a[href*="twitter"]');
  }

  get facebookLink() {
    return this.page.locator('a[href*="facebook"]');
  }

  get linkedinLink() {
    return this.page.locator('a[href*="linkedin"]');
  }

  get copyrightText() {
    return this.page.locator('.footer_copy');
  }

  /**
   * Check if footer is visible
   * @returns {Promise<boolean>} True if footer visible
   */
  async isFooterVisible() {
    return await this.elementActions.isVisible(this.footerContainer);
  }

  /**
   * Get copyright text
   * @returns {Promise<string>} Copyright text
   */
  async getCopyrightText() {
    return await this.elementActions.getText(this.copyrightText);
  }

  /**
   * Check if social media links are visible
   * @returns {Promise<boolean>} True if all links visible
   */
  async areSocialLinksVisible() {
    const twitter = await this.elementActions.isVisible(this.twitterLink);
    const facebook = await this.elementActions.isVisible(this.facebookLink);
    const linkedin = await this.elementActions.isVisible(this.linkedinLink);

    return twitter && facebook && linkedin;
  }

  /**
   * Click on Twitter link
   */
  async openTwitter() {
    this.logger.step('Opening Twitter');
    await this.elementActions.click(this.twitterLink);
    this.logger.info('Twitter link clicked');
  }
}

export default FooterComponent;

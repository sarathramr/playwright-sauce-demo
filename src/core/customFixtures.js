import { test as base } from '@playwright/test';
import { createLogger } from '../utils/logger.js';

/**
 * Custom Fixtures
 * Extends Playwright's base test with custom fixtures
 */
export const test = base.extend({
  /**
   * Logger fixture - provides logger instance to tests
   */
  logger: async ({}, use) => {
    const logger = createLogger('Test');
    await use(logger);
  },

  /**
   * Test context fixture - useful metadata about the test
   */
  testContext: async ({ browser, browserName }, use) => {
    const context = {
      browser: browser,
      browserName: browserName,
      timestamp: new Date().toISOString(),
      startTime: Date.now(),
      getElapsedTime: () => Date.now() - context.startTime,
    };

    await use(context);
  },

  /**
   * Screenshot utility fixture
   */
  takeScreenshot: async ({ page }, use) => {
    const takeScreenshot = async (name) => {
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      await page.screenshot({
        path: `test-results/screenshots/${name}-${timestamp}.png`,
        fullPage: true,
      });
    };

    await use(takeScreenshot);
  },
});

export { expect } from '@playwright/test';

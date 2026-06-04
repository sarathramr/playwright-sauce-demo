import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

/**
 * Environment Manager
 * Handles all environment-specific configurations
 */
class EnvironmentManager {
  constructor() {
    this.env = process.env;
  }

  /**
   * Get environment variable with optional default value
   * @param {string} key - Environment variable name
   * @param {string} defaultValue - Default value if not found
   * @returns {string} Environment variable value
   */
  getEnv(key, defaultValue = null) {
    const value = this.env[key];
    if (!value && !defaultValue) {
      throw new Error(`Environment variable "${key}" is not defined`);
    }
    return value || defaultValue;
  }

  /**
   * Get base URL for test execution
   * @returns {string} Base URL
   */
  getBaseUrl() {
    return this.getEnv('BASE_URL', 'https://www.saucedemo.com');
  }

  /**
   * Get valid test user credentials
   * @returns {Object} User credentials
   */
  getTestUsers() {
    return {
      standard: {
        username: this.getEnv('STANDARD_USER'),
        password: this.getEnv('VALID_PASSWORD'),
      },
      locked: {
        username: this.getEnv('LOCKED_USER'),
        password: this.getEnv('VALID_PASSWORD'),
      },
      problem: {
        username: this.getEnv('PROBLEM_USER'),
        password: this.getEnv('VALID_PASSWORD'),
      },
      performance: {
        username: this.getEnv('PERFORMANCE_USER'),
        password: this.getEnv('VALID_PASSWORD'),
      },
    };
  }

  /**
   * Get log level
   * @returns {string} Log level
   */
  getLogLevel() {
    return this.getEnv('LOG_LEVEL', 'info');
  }

  /**
   * Get timeout value in milliseconds
   * @returns {number} Timeout in ms
   */
  getTimeout() {
    return parseInt(this.getEnv('TIMEOUT', '10000'), 10);
  }

  /**
   * Check if screenshots should be taken on failure
   * @returns {boolean} True if enabled
   */
  isScreenshotOnFailure() {
    return this.getEnv('SCREENSHOT_ON_FAILURE', 'true').toLowerCase() === 'true';
  }

  /**
   * Check if videos should be captured on failure
   * @returns {boolean} True if enabled
   */
  isVideoOnFailure() {
    return this.getEnv('VIDEO_ON_FAILURE', 'true').toLowerCase() === 'true';
  }
}

// Export singleton instance
const envManager = new EnvironmentManager();

export const getEnv = (key, defaultValue) => envManager.getEnv(key, defaultValue);
export const getBaseUrl = () => envManager.getBaseUrl();
export const getTestUsers = () => envManager.getTestUsers();
export const getLogLevel = () => envManager.getLogLevel();
export const getTimeout = () => envManager.getTimeout();
export const isScreenshotOnFailure = () => envManager.isScreenshotOnFailure();
export const isVideoOnFailure = () => envManager.isVideoOnFailure();

export default envManager;

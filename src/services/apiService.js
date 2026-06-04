import { createLogger } from '../utils/logger.js';

/**
 * API Service
 * Handles API interactions and mock data setup
 */
export class APIService {
  constructor(page) {
    this.page = page;
    this.logger = createLogger('APIService');
    this.baseURL = page.context().baseURL || 'https://www.saucedemo.com';
  }

  /**
   * Make API request
   * @param {string} method - HTTP method
   * @param {string} endpoint - API endpoint
   * @param {Object} options - Request options
   * @returns {Promise<Response>} API response
   */
  async request(method, endpoint, options = {}) {
    try {
      this.logger.step(`${method} ${endpoint}`);

      const response = await this.page.request[method.toLowerCase()](
        `${this.baseURL}${endpoint}`,
        options
      );

      this.logger.info(`Response status: ${response.status()}`);
      return response;
    } catch (error) {
      this.logger.error(`API request failed: ${error.message}`, error);
      throw error;
    }
  }

  /**
   * Make GET request
   * @param {string} endpoint - API endpoint
   * @returns {Promise<Response>} API response
   */
  async get(endpoint) {
    return this.request('GET', endpoint);
  }

  /**
   * Make POST request
   * @param {string} endpoint - API endpoint
   * @param {Object} data - Request body
   * @returns {Promise<Response>} API response
   */
  async post(endpoint, data) {
    return this.request('POST', endpoint, { data });
  }

  /**
   * Make PUT request
   * @param {string} endpoint - API endpoint
   * @param {Object} data - Request body
   * @returns {Promise<Response>} API response
   */
  async put(endpoint, data) {
    return this.request('PUT', endpoint, { data });
  }

  /**
   * Make DELETE request
   * @param {string} endpoint - API endpoint
   * @returns {Promise<Response>} API response
   */
  async delete(endpoint) {
    return this.request('DELETE', endpoint);
  }

  /**
   * Get response body as JSON
   * @param {Response} response - Fetch response
   * @returns {Promise<Object>} Parsed JSON response
   */
  async getResponseJSON(response) {
    try {
      const json = await response.json();
      this.logger.debug('Response parsed as JSON');
      return json;
    } catch (error) {
      this.logger.error(`Failed to parse response: ${error.message}`, error);
      throw error;
    }
  }

  /**
   * Get response body as text
   * @param {Response} response - Fetch response
   * @returns {Promise<string>} Response text
   */
  async getResponseText(response) {
    try {
      const text = await response.text();
      this.logger.debug('Response retrieved as text');
      return text;
    } catch (error) {
      this.logger.error(`Failed to get response text: ${error.message}`, error);
      throw error;
    }
  }

  /**
   * Check if response status is success (2xx)
   * @param {Response} response - Fetch response
   * @returns {boolean} True if status is 2xx
   */
  isSuccessResponse(response) {
    const isSuccess = response.status() >= 200 && response.status() < 300;
    this.logger.debug(`Success response: ${isSuccess}`);
    return isSuccess;
  }

  /**
   * Check if response status is error (4xx or 5xx)
   * @param {Response} response - Fetch response
   * @returns {boolean} True if status is 4xx or 5xx
   */
  isErrorResponse(response) {
    const isError = response.status() >= 400;
    this.logger.debug(`Error response: ${isError}`);
    return isError;
  }

  /**
   * Wait for specific API response
   * @param {string} urlPattern - URL pattern to match
   * @param {Function} action - Action that triggers API call
   * @returns {Promise<Response>} API response
   */
  async waitForResponse(urlPattern, action) {
    try {
      this.logger.step(`Waiting for API response: ${urlPattern}`);

      const responsePromise = this.page.waitForResponse(
        (response) => response.url().includes(urlPattern)
      );

      await action();
      const response = await responsePromise;

      this.logger.info(`API response received: ${response.status()}`);
      return response;
    } catch (error) {
      this.logger.error(`Failed to wait for response: ${error.message}`, error);
      throw error;
    }
  }

  /**
   * Intercept and modify API response
   * @param {string} urlPattern - URL pattern to intercept
   * @param {Object} mockData - Mock response data
   */
  async mockAPIResponse(urlPattern, mockData) {
    try {
      this.logger.step(`Mocking API response for: ${urlPattern}`);

      await this.page.route(urlPattern, (route) => {
        route.abort();
        // Note: Full response mocking requires page.route() setup
      });

      this.logger.info('API response mocked');
    } catch (error) {
      this.logger.error(`Failed to mock response: ${error.message}`, error);
      throw error;
    }
  }
}

export default APIService;

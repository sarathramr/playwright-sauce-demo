/**
 * Test Data Factory
 * Generates and manages test data
 */
export class TestDataFactory {
  /**
   * Get valid checkout information
   * @returns {Object} Checkout info
   */
  static getCheckoutInfo() {
    return {
      firstName: 'John',
      lastName: 'Doe',
      postalCode: '12345',
    };
  }

  /**
   * Get invalid checkout information (missing postal code)
   * @returns {Object} Incomplete checkout info
   */
  static getIncompleteCheckoutInfo() {
    return {
      firstName: 'Jane',
      lastName: 'Smith',
      postalCode: '',
    };
  }

  /**
   * Get checkout info with special characters
   * @returns {Object} Checkout info with special characters
   */
  static getCheckoutInfoWithSpecialChars() {
    return {
      firstName: "O'Brien",
      lastName: "García-López",
      postalCode: '12345-6789',
    };
  }

  /**
   * Get product names available in Sauce Demo
   * @returns {string[]} Product names
   */
  static getProductNames() {
    return [
      'Sauce Labs Backpack',
      'Sauce Labs Bike Light',
      'Sauce Labs Bolt T-Shirt',
      'Sauce Labs Fleece Jacket',
      'Sauce Labs Onesie',
      'Test.allTheThings() T-Shirt (Red)',
    ];
  }

  /**
   * Get popular products for testing
   * @returns {string[]} Product names
   */
  static getPopularProducts() {
    return [
      'Sauce Labs Backpack',
      'Sauce Labs Bike Light',
      'Sauce Labs Bolt T-Shirt',
    ];
  }

  /**
   * Get single product for basic testing
   * @returns {string} Product name
   */
  static getSingleProduct() {
    return 'Sauce Labs Backpack';
  }

  /**
   * Get multiple products
   * @param {number} count - Number of products to return
   * @returns {string[]} Product names
   */
  static getMultipleProducts(count = 2) {
    return this.getProductNames().slice(0, count);
  }

  /**
   * Get sort options
   * @returns {Object} Sort options with keys and labels
   */
  static getSortOptions() {
    return {
      az: 'Name (A to Z)',
      za: 'Name (Z to A)',
      lohi: 'Price (low to high)',
      hilo: 'Price (high to low)',
    };
  }

  /**
   * Get test scenarios
   * @returns {Object[]} Test scenarios for parametrized tests
   */
  static getTestScenarios() {
    return [
      { name: 'Single product purchase', products: 1 },
      { name: 'Multiple products purchase', products: 3 },
      { name: 'All products purchase', products: 6 },
    ];
  }
}

export default TestDataFactory;

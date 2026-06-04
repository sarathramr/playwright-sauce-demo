import { getTestUsers } from '../utils/envManager.js';

/**
 * User Factory
 * Creates test user objects with various scenarios
 */
export class UserFactory {
  /**
   * Create standard user
   * @returns {Object} User object
   */
  static getStandardUser() {
    const users = getTestUsers();
    return {
      username: users.standard.username,
      password: users.standard.password,
      role: 'standard_user',
      firstName: 'Standard',
      lastName: 'User',
      zipCode: '12345',
    };
  }

  /**
   * Create locked-out user
   * @returns {Object} User object
   */
  static getLockedUser() {
    const users = getTestUsers();
    return {
      username: users.locked.username,
      password: users.locked.password,
      role: 'locked_user',
      firstName: 'Locked',
      lastName: 'User',
      zipCode: '54321',
    };
  }

  /**
   * Create problem user
   * @returns {Object} User object
   */
  static getProblemUser() {
    const users = getTestUsers();
    return {
      username: users.problem.username,
      password: users.problem.password,
      role: 'problem_user',
      firstName: 'Problem',
      lastName: 'User',
      zipCode: '99999',
    };
  }

  /**
   * Create performance user
   * @returns {Object} User object
   */
  static getPerformanceUser() {
    const users = getTestUsers();
    return {
      username: users.performance.username,
      password: users.performance.password,
      role: 'performance_user',
      firstName: 'Performance',
      lastName: 'User',
      zipCode: '11111',
    };
  }

  /**
   * Create user with custom credentials
   * @param {string} username - Username
   * @param {string} password - Password
   * @returns {Object} User object
   */
  static createCustomUser(username, password) {
    return {
      username,
      password,
      role: 'custom_user',
      firstName: 'Custom',
      lastName: 'User',
      zipCode: '00000',
    };
  }

  /**
   * Get all test users
   * @returns {Object[]} Array of all test users
   */
  static getAllUsers() {
    return [
      this.getStandardUser(),
      this.getLockedUser(),
      this.getProblemUser(),
      this.getPerformanceUser(),
    ];
  }
}

export default UserFactory;

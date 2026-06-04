/**
 * Application Constants
 * Centralized configuration for timeouts, selectors, and other constants
 */

export const TIMEOUTS = {
  DEFAULT: 10000,
  SHORT: 3000,
  MEDIUM: 5000,
  LONG: 15000,
  NAVIGATION: 30000,
};

export const WAIT_STRATEGIES = {
  VISIBLE: 'visible',
  HIDDEN: 'hidden',
  STABLE: 'stable',
  ENABLED: 'enabled',
};

export const SAUCE_DEMO_USERS = {
  STANDARD: 'standard_user',
  LOCKED: 'locked_out_user',
  PROBLEM: 'problem_user',
  PERFORMANCE: 'performance_glitch_user',
};

export const SAUCE_DEMO_PASSWORD = 'secret_sauce';

export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  SERVER_ERROR: 500,
};

export const LOG_LEVELS = {
  ERROR: 'error',
  WARN: 'warn',
  INFO: 'info',
  DEBUG: 'debug',
};

export default {
  TIMEOUTS,
  WAIT_STRATEGIES,
  SAUCE_DEMO_USERS,
  SAUCE_DEMO_PASSWORD,
  HTTP_STATUS,
  LOG_LEVELS,
};

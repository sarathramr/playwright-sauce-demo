import { getLogLevel } from './envManager.js';

/**
 * Logger Utility
 * Provides centralized logging with different severity levels
 */
class Logger {
  constructor(className = '') {
    this.className = className;
    this.logLevel = getLogLevel();
    this.levels = { error: 0, warn: 1, info: 2, debug: 3 };
  }

  /**
   * Format log message with timestamp and class name
   * @private
   */
  _formatMessage(message) {
    const timestamp = new Date().toISOString();
    const prefix = this.className ? `[${this.className}]` : '';
    return `${timestamp} ${prefix} ${message}`;
  }

  /**
   * Check if log level should be printed
   * @private
   */
  _shouldLog(level) {
    return this.levels[level] <= this.levels[this.logLevel];
  }

  error(message, error = null) {
    if (this._shouldLog('error')) {
      const errorMsg = error ? `${message}\n${error.stack || error}` : message;
      console.error('❌ ERROR:', this._formatMessage(errorMsg));
    }
  }

  warn(message) {
    if (this._shouldLog('warn')) {
      console.warn('⚠️ WARN:', this._formatMessage(message));
    }
  }

  info(message) {
    if (this._shouldLog('info')) {
      console.log('ℹ️ INFO:', this._formatMessage(message));
    }
  }

  debug(message) {
    if (this._shouldLog('debug')) {
      console.log('🐛 DEBUG:', this._formatMessage(message));
    }
  }

  step(stepName, status = 'start') {
    const icon = status === 'start' ? '▶️' : '✅';
    this.info(`${icon} ${stepName}`);
  }
}

/**
 * Factory function to create logger instances
 * @param {string} className - Name of the class using the logger
 * @returns {Logger} Logger instance
 */
export const createLogger = (className = '') => new Logger(className);

export default Logger;

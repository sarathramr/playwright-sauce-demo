/**
 * TypeScript Type Definitions
 * Prepared for future TypeScript migration
 */

/**
 * User object interface
 */
interface IUser {
  username: string;
  password: string;
  role: string;
  firstName: string;
  lastName: string;
  zipCode: string;
}

/**
 * Checkout information interface
 */
interface ICheckoutInfo {
  firstName: string;
  lastName: string;
  postalCode: string;
}

/**
 * Test context interface
 */
interface ITestContext {
  browser: any;
  browserName: string;
  timestamp: string;
  startTime: number;
  getElapsedTime(): number;
}

/**
 * API response interface
 */
interface IAPIResponse {
  status: number;
  body: any;
  headers: Record<string, string>;
}

/**
 * Test result interface
 */
interface ITestResult {
  name: string;
  status: 'passed' | 'failed' | 'skipped' | 'timeout';
  duration: number;
  error?: Error;
}

/**
 * Logger interface
 */
interface ILogger {
  error(message: string, error?: Error): void;
  warn(message: string): void;
  info(message: string): void;
  debug(message: string): void;
  step(stepName: string, status?: 'start' | 'end'): void;
}

export type {
  IUser,
  ICheckoutInfo,
  ITestContext,
  IAPIResponse,
  ITestResult,
  ILogger,
};

# Playwright Sauce Demo Framework

A scalable, maintainable enterprise-grade Playwright automation framework built with **JavaScript (Node.js)** following SOLID principles and best practices.

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [Architecture](#architecture)
- [Setup & Installation](#setup--installation)
- [Configuration](#configuration)
- [Project Structure](#project-structure)
- [Running Tests](#running-tests)
- [Framework Features](#framework-features)
- [Page Objects](#page-objects)
- [Test Data & Factories](#test-data--factories)
- [Best Practices](#best-practices)
- [Troubleshooting](#troubleshooting)

## 🎯 Project Overview

This framework provides a complete testing solution for **Sauce Demo** (https://www.saucedemo.com), demonstrating:

✅ **Layered Architecture** with clear separation of concerns  
✅ **Page Object Model (POM)** for maintainable test code  
✅ **SOLID Principles** throughout the codebase  
✅ **Dependency Injection** via Playwright fixtures  
✅ **Centralized Logging & Error Handling**  
✅ **Automatic Reporting** with HTML & Allure  
✅ **Parallel Execution** with cross-browser support  
✅ **Test Data Management** with factories and JSON files  

## 🏗️ Architecture

### Layered Structure

```
┌─────────────────────────────────────────────────────────┐
│ Test Layer (*.spec.js)                                  │
│ - Tests organized by feature                            │
│ - Use custom fixtures for dependency injection          │
└──────────────────┬──────────────────────────────────────┘
                   │ uses
┌──────────────────▼──────────────────────────────────────┐
│ Service Layer (services/)                               │
│ - High-level business operations                        │
│ - User operations, API interactions                     │
└──────────────────┬──────────────────────────────────────┘
                   │ uses
┌──────────────────▼──────────────────────────────────────┐
│ Page Layer (pages/)                                     │
│ - Page Object Model classes                            │
│ - Encapsulate page interactions                        │
└──────────────────┬──────────────────────────────────────┘
                   │ uses
┌──────────────────▼──────────────────────────────────────┐
│ Component Layer (components/)                           │
│ - Reusable UI components                               │
│ - Shared UI patterns                                   │
└──────────────────┬──────────────────────────────────────┘
                   │ uses
┌──────────────────▼──────────────────────────────────────┐
│ Wrapper Layer (wrappers/)                               │
│ - ElementActions: Click, Type, etc.                    │
│ - WaitActions: Wait for visibility, conditions, etc.   │
│ - DropdownActions: Dropdown-specific actions           │
└──────────────────┬──────────────────────────────────────┘
                   │ uses
┌──────────────────▼──────────────────────────────────────┐
│ Core Layer (core/)                                      │
│ - BasePage: Common page functionality                  │
│ - CustomFixtures: Playwright test extensions           │
│ - Global setup/teardown                                │
└──────────────────┬──────────────────────────────────────┘
                   │ uses
┌──────────────────▼──────────────────────────────────────┐
│ Utils Layer (utils/)                                    │
│ - Logger: Structured logging                           │
│ - EnvManager: Environment configuration                │
│ - Constants: Centralized constants                     │
│ - ExceptionUtil: Error handling                        │
└─────────────────────────────────────────────────────────┘
```

## 🚀 Setup & Installation

### Prerequisites

- Node.js 16+
- npm or yarn

### Installation Steps

```bash
# 1. Clone or navigate to the project
cd playwright-sauce-demo

# 2. Install dependencies
npm install

# 3. Verify installation
npx playwright --version
```

### Install Browsers

```bash
# Install Chromium, Firefox, WebKit
npx playwright install

# Install system dependencies (Linux only)
npx playwright install-deps
```

## ⚙️ Configuration

### Environment Variables (.env)

```env
BASE_URL=https://www.saucedemo.com
STANDARD_USER=standard_user
LOCKED_USER=locked_out_user
PROBLEM_USER=problem_user
PERFORMANCE_USER=performance_glitch_user
VALID_PASSWORD=secret_sauce
LOG_LEVEL=info
TIMEOUT=10000
SCREENSHOT_ON_FAILURE=true
VIDEO_ON_FAILURE=true
```

### Playwright Configuration (playwright.config.js)

Key settings:
- **Workers**: Parallel execution (default: 4)
- **Retries**: Failed test retries (default: 2 in CI)
- **Timeout**: Test timeout (default: 30s)
- **Reporters**: HTML, JSON, JUnit, Allure, List
- **Trace**: Traces on first retry
- **Video**: Video capture on failure

## 📁 Project Structure

```
playwright-sauce-demo/
├── playwright.config.js          # Playwright configuration
├── package.json                  # Dependencies and scripts
├── .env                         # Environment variables
├── .gitignore
│
├── src/
│   ├── core/
│   │   ├── basePage.js          # Base page class with common methods
│   │   ├── customFixtures.js    # Custom Playwright fixtures
│   │   ├── globalSetup.js       # Global setup before tests
│   │   └── globalTeardown.js    # Global teardown after tests
│   │
│   ├── wrappers/
│   │   ├── elementActions.js    # UI interaction wrappers
│   │   ├── waitActions.js       # Wait and synchronization wrappers
│   │   └── dropdownActions.js   # Dropdown-specific wrappers
│   │
│   ├── pages/
│   │   ├── loginPage.js         # Login page object
│   │   ├── inventoryPage.js     # Inventory/Products page object
│   │   ├── cartPage.js          # Shopping cart page object
│   │   └── checkoutPage.js      # Checkout page object
│   │
│   ├── components/              # Reusable UI components (future use)
│   │   ├── header.component.js
│   │   └── footer.component.js
│   │
│   ├── services/
│   │   ├── apiService.js        # API interaction service
│   │   └── userService.js       # User operations service
│   │
│   ├── tests/
│   │   ├── auth/
│   │   │   └── login.spec.js    # Login test suite
│   │   └── inventory/
│   │       ├── shopping.spec.js # Shopping test suite
│   │       └── checkout.spec.js # Checkout test suite
│   │
│   ├── test-data/
│   │   └── testData.json        # Test data in JSON format
│   │
│   ├── factories/
│   │   ├── userFactory.js       # Test user factory
│   │   └── testDataFactory.js   # Test data factory
│   │
│   ├── utils/
│   │   ├── envManager.js        # Environment configuration
│   │   ├── logger.js            # Structured logging
│   │   ├── constants.js         # Application constants
│   │   └── exceptionUtil.js     # Error handling utilities
│   │
│   └── types/                   # TypeScript type definitions (future use)
│
├── test-results/
│   ├── screenshots/             # Screenshots on failure
│   ├── html-dumps/              # HTML page dumps
│   └── results.json             # Test results
│
├── playwright-report/           # HTML test report
├── allure-results/              # Allure test results
└── README.md
```

## 🧪 Running Tests

### Run All Tests

```bash
npm test
```

### Run Tests by Tag

```bash
# Run only smoke tests
npm run test:smoke

# Run only regression tests
npm run test:regression
```

### Run Tests in Different Browsers

```bash
# Chrome only
npm run test:chrome

# Firefox only
npm run test:firefox

# WebKit (Safari) only
npm run test:webkit
```

### Run Tests with Options

```bash
# Headed mode (see browser)
npm run test:headed

# Debug mode
npm run test:debug

# Parallel execution
npm run test:parallel

# Serial execution
npm run test:serial
```

### View Reports

```bash
# View HTML report
npm run report

# View Allure report
npm run report:allure
```

## ✨ Framework Features

### 1. Smart Waits

```javascript
// Wait for element visibility
await this.waitActions.waitForVisible(locator, timeout);

// Wait for URL navigation
await this.waitActions.waitForURL(/inventory/);

// Wait for custom condition
await this.waitActions.waitForCondition(async () => {
  return await element.count() === 5;
});
```

### 2. Element Interactions

```javascript
// Click with automatic wait
await this.elementActions.click(locator);

// Type with delay
await this.elementActions.type(locator, "text");

// Select dropdown option
await this.dropdownActions.selectByText(selectLocator, "Option Text");

// Get element text
const text = await this.elementActions.getText(locator);
```

### 3. Comprehensive Logging

```javascript
this.logger.step('Starting login process');
this.logger.info('Login successful');
this.logger.debug('User object: ' + JSON.stringify(user));
this.logger.error('Login failed', error);
```

### 4. Automatic Artifacts

- **Screenshots**: Automatically captured on failure
- **Videos**: Recorded for failed tests
- **Traces**: Playwright traces for debugging
- **HTML Dumps**: Page state saved on error

### 5. Error Handling

```javascript
try {
  await this.elementActions.click(locator);
} catch (error) {
  await ScreenshotUtil.captureScreenshot(page, testName, 'error');
  throw error;
}
```

### 6. Test Data Management

```javascript
// Use factory for test data
const user = UserFactory.getStandardUser();
const checkoutInfo = TestDataFactory.getCheckoutInfo();
const products = TestDataFactory.getMultipleProducts(3);
```

## 📄 Page Objects

### LoginPage

```javascript
const loginPage = new LoginPage(page);

// Navigate to login
await loginPage.navigateToLogin();

// Perform login
await loginPage.loginAndWaitForInventory(username, password);

// Get error message
const error = await loginPage.getErrorMessage();
```

### InventoryPage

```javascript
const inventory = new InventoryPage(page);

// Add item to cart
await inventory.addToCart('Sauce Labs Backpack');

// Get cart count
const count = await inventory.getCartItemCount();

// Sort items
await inventory.sortItems('lohi'); // low to high

// Go to cart
await inventory.goToCart();
```

### CartPage

```javascript
const cart = new CartPage(page);

// Get items
const itemCount = await cart.getCartItemCount();

// Remove item
await cart.removeItem('Sauce Labs Backpack');

// Change quantity
await cart.changeQuantity('Sauce Labs Backpack', 2);

// Checkout
await cart.checkout();
```

### CheckoutPage

```javascript
const checkout = new CheckoutPage(page);

// Fill checkout info
await checkout.fillCheckoutInfo({
  firstName: 'John',
  lastName: 'Doe',
  postalCode: '12345'
});

// Continue to overview
await checkout.continueToOverview();

// Finish checkout
await checkout.finishCheckout();

// Verify completion
const isCompleted = await checkout.isOrderCompleted();
```

## 🏭 Test Data & Factories

### UserFactory

```javascript
// Get standard user
const user = UserFactory.getStandardUser();

// Get locked user
const locked = UserFactory.getLockedUser();

// Get all users
const allUsers = UserFactory.getAllUsers();

// Create custom user
const custom = UserFactory.createCustomUser('username', 'password');
```

### TestDataFactory

```javascript
// Get products
const products = TestDataFactory.getProductNames();
const single = TestDataFactory.getSingleProduct();
const multiple = TestDataFactory.getMultipleProducts(3);

// Get checkout info
const info = TestDataFactory.getCheckoutInfo();

// Get test scenarios
const scenarios = TestDataFactory.getTestScenarios();
```

## 📊 Writing Tests

### Basic Test Structure

```javascript
import { test, expect } from '../core/customFixtures.js';
import { LoginPage } from '../pages/loginPage.js';

test.describe('@smoke Login Tests', () => {
  let loginPage;

  test.beforeEach(async ({ page, logger }) => {
    logger.step('Setting up test');
    loginPage = new LoginPage(page);
  });

  test('should login successfully @smoke', async ({ page, logger }) => {
    logger.step('Test: Successful login');

    await loginPage.navigateToLogin();
    await loginPage.loginAndWaitForInventory('standard_user', 'secret_sauce');

    const isSuccessful = await loginPage.isLoginSuccessful();
    expect(isSuccessful).toBeTruthy();

    logger.info('✅ Login successful');
  });
});
```

### Test Tags

- `@smoke`: Critical path tests
- `@regression`: Comprehensive tests
- Custom tags supported

## ✅ Best Practices

### 1. Use Page Objects

```javascript
// ✅ Good
const loginPage = new LoginPage(page);
await loginPage.login(username, password);

// ❌ Avoid direct locator usage in tests
await page.locator('#user-name').fill(username);
```

### 2. Meaningful Assertions

```javascript
// ✅ Good
const itemCount = await inventory.getCartItemCount();
expect(itemCount).toBe(3);

// ❌ Avoid generic assertions
expect(await inventory.cartBadge.isVisible()).toBeTruthy();
```

### 3. Use Logging

```javascript
// ✅ Good
this.logger.step('Adding item to cart');
await inventory.addToCart(product);
this.logger.info(`✅ ${product} added`);

// ❌ Avoid
// Silent operations
```

### 4. Leverage Factories

```javascript
// ✅ Good
const user = UserFactory.getStandardUser();
await login.loginAndWaitForInventory(user.username, user.password);

// ❌ Avoid hardcoding
await login.loginAndWaitForInventory('standard_user', 'secret_sauce');
```

### 5. Proper Error Handling

```javascript
// ✅ Good
try {
  await inventory.addToCart(product);
} catch (error) {
  this.logger.error('Failed to add item', error);
  await this.takeScreenshot('error');
  throw error;
}
```

## 🐛 Troubleshooting

### Tests Timeout

**Issue**: Tests timing out  
**Solution**: Increase timeout in playwright.config.js or use `test.setTimeout()`

```javascript
test.setTimeout(60000); // 60 seconds
```

### Element Not Found

**Issue**: Locators not matching  
**Solution**: 
- Use `page.pause()` to debug
- Check DOM with `inspect` mode
- Verify selectors in DevTools

### Flaky Tests

**Issue**: Intermittent failures  
**Solution**:
- Use explicit waits instead of hard waits
- Increase `waitForLoadState` timeout
- Check for dynamic content

### Screenshots/Videos Not Saving

**Issue**: Artifacts not captured  
**Solution**: Verify file system permissions and disk space

## 📚 Additional Resources

- [Playwright Documentation](https://playwright.dev)
- [Allure Reporting](https://docs.qameta.io/allure/)
- [SOLID Principles](https://en.wikipedia.org/wiki/SOLID)

## 📝 License

MIT

## 👤 Author

Your Name / Team

---

**Happy Testing! 🎉**

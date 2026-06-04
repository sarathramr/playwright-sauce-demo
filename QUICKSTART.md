# Quick Start Guide

Get the framework up and running in 5 minutes!

## 1. Install Dependencies

```bash
npm install
```

## 2. Install Browsers

```bash
npx playwright install
```

## 3. Verify Installation

```bash
# Run tests to verify setup
npm test
```

## 4. View Results

```bash
# Open HTML report
npm run report
```

## 5. Run Specific Tests

```bash
# Smoke tests only
npm run test:smoke

# In headed mode (see browser)
npm run test:headed

# Debug mode
npm run test:debug
```

## Writing Your First Test

Create a file: `src/tests/custom/first.spec.js`

```javascript
import { test, expect } from '../../core/customFixtures.js';
import { LoginPage } from '../../pages/loginPage.js';

test.describe('@smoke First Test Suite', () => {
  test('should perform login @smoke', async ({ page, logger }) => {
    logger.step('Test: First test');

    const loginPage = new LoginPage(page);
    await loginPage.navigateToLogin();
    await loginPage.loginAndWaitForInventory('standard_user', 'secret_sauce');

    const isSuccessful = await loginPage.isLoginSuccessful();
    expect(isSuccessful).toBeTruthy();

    logger.info('✅ First test passed!');
  });
});
```

## Common Commands

```bash
# Run all tests
npm test

# Run specific test file
npx playwright test src/tests/auth/login.spec.js

# Run tests matching pattern
npx playwright test --grep "should login"

# Run with specific browser
npm run test:chrome

# Run tests in parallel (4 workers)
npm run test:parallel

# Run tests serially (1 worker)
npm run test:serial

# View HTML report
npm run report

# Clean test results
npm run clean
```

## Directory to Add Tests

All tests should be placed in: `src/tests/`

Structure:
- `src/tests/auth/` - Authentication tests
- `src/tests/inventory/` - Shopping/inventory tests
- `src/tests/custom/` - Your custom tests

## Key Files to Know

- **playwright.config.js** - Playwright configuration
- **.env** - Environment variables
- **src/core/basePage.js** - Base page with common methods
- **src/pages/** - Page objects
- **src/factories/** - Test data factories
- **src/utils/logger.js** - Logging utility

## Debugging Tests

### Pause Execution
```javascript
await page.pause(); // Opens inspector
```

### Take Screenshots
```javascript
await loginPage.takeScreenshot('debug-screenshot');
```

### View Traces
```bash
npx playwright show-trace trace.zip
```

### Debug Single Test
```bash
npx playwright test --debug src/tests/auth/login.spec.js
```

## Environment Variables

Modify `.env` for different environments:

```env
BASE_URL=https://www.saucedemo.com
STANDARD_USER=standard_user
VALID_PASSWORD=secret_sauce
LOG_LEVEL=info  # error, warn, info, debug
TIMEOUT=10000
```

## Need Help?

- Check **README.md** for detailed documentation
- Review existing tests in `src/tests/` for examples
- Read inline comments in framework files
- Enable debug logging: `LOG_LEVEL=debug` in .env

---

**You're all set! Happy testing! 🚀**

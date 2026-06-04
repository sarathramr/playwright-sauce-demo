# Test Configuration Guide

## Playwright Configuration (playwright.config.js)

### Basic Settings

```javascript
{
  // Test directory pattern
  testDir: './src/tests',

  // Full parallelization
  fullyParallel: true,

  // Fail on .only in CI
  forbidOnly: !!process.env.CI,

  // Automatic retries for failed tests
  retries: process.env.CI ? 2 : 0,

  // Number of parallel workers
  workers: process.env.CI ? 1 : 4,
}
```

### Timeouts

```javascript
{
  // Per-test timeout (30 seconds)
  timeout: 30000,

  // Expect timeout (5 seconds)
  expect: {
    timeout: 5000
  },

  // Action timeout (10 seconds)
  use: {
    actionTimeout: 10000,
    navigationTimeout: 30000,
  }
}
```

### Reporters

**Enabled Reporters**:
- **html** - Interactive HTML report
- **json** - Machine-readable results
- **junit** - CI/CD integration
- **allure-playwright** - Allure integration
- **list** - Console output

**View Reports**:
```bash
npm run report              # HTML report
npm run report:allure       # Allure report
```

### Screenshots & Videos

```javascript
{
  use: {
    // Take screenshot on failure
    screenshot: 'only-on-failure',

    // Record video on failure
    video: 'retain-on-failure',

    // Trace for debugging
    trace: 'on-first-retry',
  }
}
```

**View Artifacts**:
- Screenshots: `test-results/screenshots/`
- Videos: `test-results/`
- Traces: `test-results/`

### Browser Configuration

Configured browsers:
- **Chromium** - Chrome/Edge equivalent
- **Firefox** - Firefox
- **WebKit** - Safari equivalent

Run specific browser:
```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

## Environment Variables (.env)

### Application URLs

```env
# Base URL for Sauce Demo
BASE_URL=https://www.saucedemo.com
```

### Test Users

```env
# Standard user (all features)
STANDARD_USER=standard_user

# Locked out user (login fails)
LOCKED_USER=locked_out_user

# Problem user (visual glitches)
PROBLEM_USER=problem_user

# Performance user (slow load)
PERFORMANCE_USER=performance_glitch_user
```

### Credentials

```env
# Password for all users (Sauce Demo)
VALID_PASSWORD=secret_sauce
```

### Logging

```env
# Log level: error, warn, info, debug
LOG_LEVEL=info
```

### Timeouts

```env
# Default timeout in milliseconds
TIMEOUT=10000
```

### Features

```env
# Screenshot capture on failure
SCREENSHOT_ON_FAILURE=true

# Video recording on failure
VIDEO_ON_FAILURE=true
```

## Running Tests with Configuration

### By Tag

```bash
# Smoke tests (critical path)
npm run test:smoke

# Regression tests (comprehensive)
npm run test:regression

# Custom tag
npx playwright test --grep @custom
```

### By Browser

```bash
npm run test:chrome      # Chromium only
npm run test:firefox     # Firefox only
npm run test:webkit      # WebKit only
```

### By Execution Mode

```bash
npm run test:headed      # See browser
npm run test:debug       # Debug mode
npm run test:parallel    # Parallel execution
npm run test:serial      # Serial execution
```

### By File or Pattern

```bash
# Specific file
npx playwright test src/tests/auth/login.spec.js

# Pattern match
npx playwright test --grep "should login"

# Directory
npx playwright test src/tests/auth/
```

### Advanced Options

```bash
# Specific test
npx playwright test -g "should login successfully"

# Number of workers
npx playwright test --workers=2

# With retries
npx playwright test --retries=3

# Fail fast on first failure
npx playwright test --fail-on-console-errors

# Update snapshots
npx playwright test --update-snapshots
```

## Custom Configuration Per Environment

### Create .env.staging

```env
BASE_URL=https://staging.saucedemo.com
LOG_LEVEL=debug
TIMEOUT=15000
```

### Load Different Environment

```bash
# Load .env.staging
npx dotenv -e .env.staging -- npx playwright test
```

## Performance Tuning

### Optimize for Speed

```bash
# Maximum parallelization
npm run test:parallel

# Reduce timeouts for fast environment
TIMEOUT=5000 npm test
```

### Optimize for Stability

```bash
# Serial execution
npm run test:serial

# Longer timeouts
TIMEOUT=20000 npm test

# More retries
npx playwright test --retries=3
```

## CI/CD Integration

### GitHub Actions Example

```yaml
name: Playwright Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm ci
      - run: npx playwright install --with-deps
      - run: npm test
      - uses: actions/upload-artifact@v3
        if: always()
        with:
          name: playwright-report
          path: playwright-report/
```

## Environment-Specific Configuration

### Local Development
```bash
npm run test:debug    # Debug single tests
npm run test:headed   # See browser
```

### CI/CD Pipeline
```bash
npm test              # Run all tests
npm run report        # Generate reports
npm run clean         # Clean artifacts
```

### Manual Testing
```bash
npm run test:headed   # Visible execution
npx playwright codegen https://www.saucedemo.com  # Record tests
```

## Troubleshooting Configuration

### Tests Timeout Frequently

**Solution**: Increase timeout in .env
```env
TIMEOUT=20000  # 20 seconds
```

### CI Tests Fail Locally Works

**Solution**: Match CI configuration
```bash
npx playwright test --project=chromium --workers=1
```

### Slow Network Issues

**Solution**: Increase navigation timeout
```javascript
// In playwright.config.js
use: {
  navigationTimeout: 60000  // 60 seconds
}
```

### Reports Not Generated

**Solution**: Verify reporter configuration
```bash
# Check if reporters are listed
npx playwright test --list
```

---

**Configure based on your environment and requirements!**

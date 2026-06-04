# Framework Architecture Guide

## Overview

This Playwright framework follows enterprise-level best practices with a layered architecture design.

## Architectural Layers

### 1. Test Layer (tests/)

**Purpose**: Contains test specifications organized by feature/module

**Files**: `*.spec.js`

**Responsibilities**:
- Define test cases
- Use page objects and services
- Assert expected behavior
- Use custom fixtures for dependency injection

**Example**:
```javascript
test('should login successfully @smoke', async ({ page, logger }) => {
  const loginPage = new LoginPage(page);
  await loginPage.login(username, password);
  expect(await loginPage.isLoginSuccessful()).toBeTruthy();
});
```

### 2. Service Layer (services/)

**Purpose**: High-level business operations and workflows

**Files**: `*Service.js`

**Responsibilities**:
- Combine multiple page operations
- Handle business workflows
- Provide high-level APIs for tests
- Manage test data setup

**Example**:
```javascript
export class UserService {
  async loginAsStandardUser() {
    const user = UserFactory.getStandardUser();
    await this.loginPage.navigateToLogin();
    await this.loginPage.loginAndWaitForInventory(user.username, user.password);
  }
}
```

### 3. Page Layer (pages/)

**Purpose**: Page Object Model - encapsulate page interactions

**Files**: `*Page.js`

**Responsibilities**:
- Define locators
- Provide methods for page actions
- Hide implementation details
- Ensure reusable page interactions

**Example**:
```javascript
export class LoginPage extends BasePage {
  get usernameInput() {
    return this.page.locator('#user-name');
  }

  async login(username, password) {
    await this.elementActions.fill(this.usernameInput, username);
    await this.elementActions.click(this.loginButton);
  }
}
```

### 4. Wrapper Layer (wrappers/)

**Purpose**: Reusable UI interaction patterns with built-in waits and error handling

**Files**: `*Actions.js`

**Classes**:
- `ElementActions` - Click, Type, Select, Get properties
- `WaitActions` - Wait for visibility, conditions, URLs
- `DropdownActions` - Dropdown-specific interactions

**Responsibilities**:
- Implement robust interaction methods
- Handle waits and synchronization
- Log all actions
- Provide consistent error handling

**Example**:
```javascript
// With smart waits and logging
await elementActions.click(locator);

// Equivalent without wrapper
await locator.waitFor({ state: 'visible' });
await locator.click();
```

### 5. Component Layer (components/)

**Purpose**: Reusable UI components (header, footer, modals, etc.)

**Files**: `*.component.js`

**Responsibilities**:
- Encapsulate shared UI elements
- Provide common component operations
- Reduce duplication across pages

**Example**:
```javascript
export class HeaderComponent extends BasePage {
  get cartIcon() {
    return this.page.locator('.shopping_cart_link');
  }

  async goToCart() {
    await this.elementActions.click(this.cartIcon);
  }
}
```

### 6. Core Layer (core/)

**Purpose**: Foundation classes and fixtures

**Files**:
- `basePage.js` - Base class for all pages
- `customFixtures.js` - Playwright test extensions
- `globalSetup.js` / `globalTeardown.js` - Test lifecycle

**Responsibilities**:
- Provide common page functionality
- Set up test fixtures
- Initialize action wrappers
- Manage browser/page lifecycle

### 7. Utility Layer (utils/)

**Purpose**: Cross-cutting concerns and utilities

**Files**:
- `logger.js` - Structured logging
- `envManager.js` - Configuration management
- `constants.js` - Centralized constants
- `exceptionUtil.js` - Error handling

**Responsibilities**:
- Logging with severity levels
- Environment variable management
- Error/exception handling
- Centralized constants

### 8. Factory Layer (factories/)

**Purpose**: Test data generation

**Files**: `*Factory.js`

**Classes**:
- `UserFactory` - Test user objects
- `TestDataFactory` - Test data and scenarios

**Responsibilities**:
- Generate realistic test data
- Provide data for parameterized tests
- Support multiple test scenarios

## Data Flow Example

### Login to Purchase Workflow

```
Test Case (login.spec.js)
    ↓
UserService.loginAsStandardUser()
    ↓
LoginPage.loginAndWaitForInventory()
    ↓
ElementActions.fill() + click()
    ↓
WaitActions.waitForURL()
    ↓
Logger.step() & logger.info()
    ↓
✅ Test Passes
```

## Design Principles Applied

### 1. Single Responsibility Principle
- Each class has one reason to change
- LoginPage handles login, InventoryPage handles products

### 2. Open/Closed Principle
- Pages extend BasePage (open for extension)
- Don't modify existing page classes (closed for modification)

### 3. Liskov Substitution Principle
- All pages extend BasePage and can be used interchangeably
- Any page can use ElementActions, WaitActions, etc.

### 4. Interface Segregation Principle
- Custom fixtures only provide what tests need
- Services provide focused APIs

### 5. Dependency Injection
- Pages receive ElementActions, WaitActions via constructor
- Tests receive page via Playwright fixtures
- No hardcoded dependencies

## Extension Points

### Adding New Page

```javascript
// src/pages/customPage.js
import { BasePage } from '../core/basePage.js';

export class CustomPage extends BasePage {
  get myElement() {
    return this.page.locator('[data-test="my-element"]');
  }

  async myAction() {
    await this.elementActions.click(this.myElement);
  }
}
```

### Adding New Service

```javascript
// src/services/customService.js
export class CustomService {
  constructor(page) {
    this.page = page;
  }

  async performComplexOperation() {
    // Use multiple pages/components
  }
}
```

### Adding New Test

```javascript
// src/tests/feature/custom.spec.js
test('should test custom feature @smoke', async ({ page, logger }) => {
  const page = new CustomPage(page);
  // Test logic
});
```

## Configuration & Constants

- **Environment variables** in `.env`
- **Playwright config** in `playwright.config.js`
- **App constants** in `src/utils/constants.js`
- **Test data** in `src/test-data/` and factories

## Best Practices

1. **Keep Tests Simple** - Tests should read like specifications
2. **Use Page Objects** - Never access page directly in tests
3. **Leverage Factories** - Use test data factories
4. **Log Extensively** - Use logger for debugging
5. **Handle Errors** - Use exceptionUtil for consistent error handling
6. **Avoid Hard Waits** - Use WaitActions for intelligent waiting
7. **DRY** - Extract common patterns to methods/components
8. **SOLID** - Follow SOLID principles

## File Organization Guidelines

```
src/
├── core/                  # Framework foundation
├── wrappers/              # Interaction patterns
├── pages/                 # Page objects
├── components/            # Reusable components
├── services/              # Business operations
├── tests/                 # Test specifications
├── test-data/             # Test data files
├── factories/             # Test data generation
├── utils/                 # Utilities & helpers
└── types/                 # Type definitions
```

## Testing Patterns

### Given-When-Then (BDD Style)

```javascript
test('should complete purchase', async ({ page, logger }) => {
  // Given: User is logged in
  await userService.loginAsStandardUser();

  // When: User adds item and completes checkout
  await inventory.addToCart(product);
  await inventory.goToCart();
  await cart.checkout();

  // Then: Order should be confirmed
  expect(await checkout.isOrderCompleted()).toBeTruthy();
});
```

### Arrange-Act-Assert (AAA Pattern)

```javascript
test('should add item to cart', async ({ page, logger }) => {
  // Arrange
  const inventory = new InventoryPage(page);
  const product = TestDataFactory.getSingleProduct();

  // Act
  await inventory.addToCart(product);

  // Assert
  const count = await inventory.getCartItemCount();
  expect(count).toBe(1);
});
```

---

**This architecture ensures maintainability, scalability, and professional test automation!**

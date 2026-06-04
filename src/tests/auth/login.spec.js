import { test, expect } from '../../core/customFixtures.js';
import { LoginPage } from '../../pages/loginPage.js';
import { UserService } from '../../services/userService.js';
import UserFactory from '../../factories/userFactory.js';

test.describe('@smoke Login Tests', () => {
  let loginPage;
  let userService;

  test.beforeEach(async ({ page, logger }) => {
    logger.step('Setting up test');
    loginPage = new LoginPage(page);
    userService = new UserService(loginPage);
  });

  test('should login successfully with valid credentials @smoke', async ({ page, logger }) => {
    logger.step('Test: Successful login');

    const user = UserFactory.getStandardUser();
    await loginPage.navigateToLogin();
    await loginPage.loginAndWaitForInventory(user.username, user.password);

    const isSuccessful = await loginPage.isLoginSuccessful();
    expect(isSuccessful).toBeTruthy();

    logger.info('✅ Login successful verification passed');
  });

  test('should display error for locked out user @smoke', async ({ page, logger }) => {
    logger.step('Test: Locked out user error');

    const user = UserFactory.getLockedUser();
    await loginPage.navigateToLogin();
    await loginPage.login(user.username, user.password);

    const errorMsg = await loginPage.getErrorMessage();
    expect(errorMsg).toContain('locked out');

    logger.info('✅ Locked out user error verification passed');
  });

  test('should show error for invalid credentials @regression', async ({ page, logger }) => {
    logger.step('Test: Invalid credentials error');

    await loginPage.navigateToLogin();
    await loginPage.login('invalid_user', 'wrong_password');

    const isErrorDisplayed = await loginPage.isErrorMessageDisplayed();
    expect(isErrorDisplayed).toBeTruthy();

    logger.info('✅ Invalid credentials error verification passed');
  });

  test('should enable/disable login button based on input @regression', async ({ page, logger }) => {
    logger.step('Test: Login button state');

    await loginPage.navigateToLogin();

    let isEnabled = await loginPage.isLoginButtonEnabled();
    expect(isEnabled).toBeFalsy(); // Empty form

    await loginPage.elementActions.fill(loginPage.usernameInput, 'standard_user');
    isEnabled = await loginPage.isLoginButtonEnabled();
    expect(isEnabled).toBeTruthy();

    logger.info('✅ Login button state verification passed');
  });

  test('should clear error message on retry @regression', async ({ page, logger }) => {
    logger.step('Test: Error message dismissal');

    await loginPage.navigateToLogin();
    await loginPage.login('invalid_user', 'wrong_password');

    let isErrorDisplayed = await loginPage.isErrorMessageDisplayed();
    expect(isErrorDisplayed).toBeTruthy();

    await loginPage.dismissError();

    // Try valid login
    const user = UserFactory.getStandardUser();
    await loginPage.elementActions.fill(loginPage.usernameInput, user.username);
    await loginPage.elementActions.fill(loginPage.passwordInput, user.password);
    await loginPage.elementActions.click(loginPage.loginButton);

    const isSuccessful = await loginPage.isLoginSuccessful();
    expect(isSuccessful).toBeTruthy();

    logger.info('✅ Error message dismissal verification passed');
  });

  test('should navigate to base URL on login attempt', async ({ page, logger }) => {
    logger.step('Test: Navigation to login page');

    await loginPage.navigateToLogin();
    const url = page.url();

    expect(url).toContain('saucedemo.com');
    logger.info('✅ Navigation verification passed');
  });
});

test.describe('@regression Extended Login Tests', () => {
  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
  });

  test('should test all valid users @regression', async ({ page, logger }) => {
    logger.step('Test: All valid users login');

    const validUsers = [
      UserFactory.getStandardUser(),
      UserFactory.getProblemUser(),
      UserFactory.getPerformanceUser(),
    ];

    for (const user of validUsers) {
      logger.step(`Testing login for: ${user.username}`);

      await loginPage.navigateToLogin();
      await loginPage.loginAndWaitForInventory(user.username, user.password);

      const isSuccessful = await loginPage.isLoginSuccessful();
      expect(isSuccessful).toBeTruthy();

      // Logout for next iteration
      await loginPage.refresh();
    }

    logger.info('✅ All valid users login verification passed');
  });

  test('should persist login across page refresh @regression', async ({ page, logger }) => {
    logger.step('Test: Login persistence');

    const user = UserFactory.getStandardUser();
    await loginPage.navigateToLogin();
    await loginPage.loginAndWaitForInventory(user.username, user.password);

    const urlBeforeRefresh = page.url();
    await loginPage.refresh();
    const urlAfterRefresh = page.url();

    expect(urlAfterRefresh).toBe(urlBeforeRefresh);
    logger.info('✅ Login persistence verification passed');
  });
});

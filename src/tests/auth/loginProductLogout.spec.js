import { test, expect } from '../../core/customFixtures.js';
import { LoginPage } from '../../pages/loginPage.js';
import { InventoryPage } from '../../pages/inventoryPage.js';
import { CartPage } from '../../pages/cartPage.js';
import { CheckoutPage } from '../../pages/checkoutPage.js';

/**
 * End-to-end flow: Login -> Product validation -> Logout
 */

test.describe('@smoke Login Product Logout Flow', () => {
  let loginPage;
  let inventoryPage;
  let cartPage;
  let checkoutPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);
  });

  test('should login, validate products, and logout successfully @smoke', async ({ page, logger }) => {
    logger.step('Login to Sauce Demo');
    await loginPage.navigateToLogin();

    await loginPage.loginAndWaitForInventory('standard_user', 'secret_sauce');
    await inventoryPage.waitForInventoryPage();

    logger.step('Validate inventory page and products');
    const itemCount = await inventoryPage.getItemCount();
    expect(itemCount).toBeGreaterThan(0);

    const firstItemName = await inventoryPage.getItemByName('Sauce Labs Backpack').locator('.inventory_item_name').textContent();
    expect(firstItemName).toBeTruthy();
    expect(firstItemName).toContain('Sauce Labs Backpack');

    logger.step('Logout from application');
    await inventoryPage.logout();

    const loginButtonVisible = await loginPage.elementActions.isVisible(loginPage.loginButton);
    expect(loginButtonVisible).toBeTruthy();

    const currentUrl = page.url();
    expect(currentUrl).toContain('saucedemo.com');

    logger.info('✅ Login -> Product validation -> Logout flow passed');
  });

  test('should login, add item to cart, checkout, return to products, and logout @smoke', async ({ page, logger }) => {
    logger.step('Login to Sauce Demo');
    await loginPage.navigateToLogin();

    await loginPage.loginAndWaitForInventory('standard_user', 'secret_sauce');
    await inventoryPage.waitForInventoryPage();

    logger.step('Add item to cart');
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.goToCart();
    await cartPage.waitForCartPage();

    logger.step('Checkout the cart');
    await cartPage.checkout();
    await checkoutPage.waitForCheckoutStep1();

    await checkoutPage.fillCheckoutInfo({
      firstName: 'John',
      lastName: 'Doe',
      postalCode: '12345',
    });
    await checkoutPage.continueToOverview();
    await checkoutPage.waitForOverview();

    const total = await checkoutPage.getOrderTotal();
    expect(total).toContain('Total:');

    await checkoutPage.finishCheckout();
    await checkoutPage.waitForCompletionPage();
    await checkoutPage.backToProducts();

    logger.step('Logout from application');
    await inventoryPage.waitForInventoryPage();
    await inventoryPage.logout();

    const loginButtonVisible = await loginPage.elementActions.isVisible(loginPage.loginButton);
    expect(loginButtonVisible).toBeTruthy();

    logger.info('✅ Login -> add to cart -> checkout -> logout flow passed');
  });
});

import { test, expect } from '../../core/customFixtures.js';
import { LoginPage } from '../../pages/loginPage.js';
import { InventoryPage } from '../../pages/inventoryPage.js';
import { CartPage } from '../../pages/cartPage.js';
import { CheckoutPage } from '../../pages/checkoutPage.js';
import UserFactory from '../../factories/userFactory.js';
import TestDataFactory from '../../factories/testDataFactory.js';

test.describe('@smoke End-to-End Checkout Flow', () => {
  let loginPage;
  let inventoryPage;
  let cartPage;
  let checkoutPage;

  test.beforeEach(async ({ page, logger }) => {
    logger.step('Setting up end-to-end test');

    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);

    // Login
    const user = UserFactory.getStandardUser();
    await loginPage.navigateToLogin();
    await loginPage.loginAndWaitForInventory(user.username, user.password);
    await inventoryPage.waitForInventoryPage();
  });

  test('should complete end-to-end purchase flow @smoke', async ({ page, logger }) => {
    logger.step('Test: Complete purchase flow - Login → Add Items → Cart → Checkout → Confirmation');

    // Add items to cart
    const products = TestDataFactory.getMultipleProducts(2);
    await inventoryPage.addMultipleToCart(products);
    logger.info(`✅ ${products.length} items added to cart`);

    // Go to cart
    await inventoryPage.goToCart();
    await cartPage.waitForCartPage();
    logger.info('✅ Navigated to cart');

    // Verify items in cart
    const cartItemCount = await cartPage.getCartItemCount();
    expect(cartItemCount).toBe(products.length);
    logger.info(`✅ Verified ${cartItemCount} items in cart`);

    // Proceed to checkout
    await cartPage.checkout();
    await checkoutPage.waitForCheckoutStep1();
    logger.info('✅ Navigated to checkout step 1');

    // Fill checkout information
    const checkoutInfo = TestDataFactory.getCheckoutInfo();
    await checkoutPage.fillCheckoutInfo(checkoutInfo);
    logger.info('✅ Checkout information filled');

    // Continue to overview
    await checkoutPage.continueToOverview();
    await checkoutPage.waitForOverview();
    logger.info('✅ Navigated to checkout overview');

    // Verify order total
    const total = await checkoutPage.getOrderTotal();
    expect(total).toBeTruthy();
    logger.info(`✅ Order total: ${total}`);

    // Complete order
    await checkoutPage.finishCheckout();
    await checkoutPage.waitForCompletionPage();
    logger.info('✅ Checkout completed');

    // Verify completion
    const isCompleted = await checkoutPage.isOrderCompleted();
    expect(isCompleted).toBeTruthy();
    logger.info('✅ Order completion verified');
  });

  test('should successfully checkout with single item @smoke', async ({ page, logger }) => {
    logger.step('Test: Single item checkout');

    const product = TestDataFactory.getSingleProduct();
    await inventoryPage.addToCart(product);
    await inventoryPage.goToCart();
    await cartPage.checkout();
    await checkoutPage.waitForCheckoutStep1();

    const checkoutInfo = TestDataFactory.getCheckoutInfo();
    await checkoutPage.fillCheckoutInfo(checkoutInfo);
    await checkoutPage.continueToOverview();

    const isCompleted = await checkoutPage.isOrderCompleted();
    expect(isCompleted).toBeFalsy(); // Not completed yet

    await checkoutPage.finishCheckout();
    await checkoutPage.waitForCompletionPage();

    expect(await checkoutPage.isOrderCompleted()).toBeTruthy();
    logger.info('✅ Single item checkout completed');
  });

  test('should return to products from completion page @smoke', async ({ page, logger }) => {
    logger.step('Test: Return to products from completion');

    const product = TestDataFactory.getSingleProduct();
    await inventoryPage.addToCart(product);
    await inventoryPage.goToCart();
    await cartPage.checkout();
    await checkoutPage.waitForCheckoutStep1();

    const checkoutInfo = TestDataFactory.getCheckoutInfo();
    await checkoutPage.fillCheckoutInfo(checkoutInfo);
    await checkoutPage.continueToOverview();
    await checkoutPage.finishCheckout();
    await checkoutPage.waitForCompletionPage();

    await checkoutPage.backToProducts();
    await inventoryPage.waitForInventoryPage();

    const itemCount = await inventoryPage.getItemCount();
    expect(itemCount).toBeGreaterThan(0);
    logger.info('✅ Successfully returned to products page');
  });
});

test.describe('@regression Checkout Edge Cases', () => {
  let loginPage;
  let inventoryPage;
  let cartPage;
  let checkoutPage;

  test.beforeEach(async ({ page, logger }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);

    const user = UserFactory.getStandardUser();
    await loginPage.navigateToLogin();
    await loginPage.loginAndWaitForInventory(user.username, user.password);
    await inventoryPage.waitForInventoryPage();
  });

  test('should cancel checkout and return to cart @regression', async ({ page, logger }) => {
    logger.step('Test: Cancel checkout');

    const product = TestDataFactory.getSingleProduct();
    await inventoryPage.addToCart(product);
    await inventoryPage.goToCart();
    await cartPage.checkout();
    await checkoutPage.waitForCheckoutStep1();

    await checkoutPage.cancelCheckout();

    const cartItemCount = await cartPage.getCartItemCount();
    expect(cartItemCount).toBe(1);
    logger.info('✅ Checkout cancelled, returned to cart');
  });

  test('should handle checkout with special characters in name @regression', async ({ page, logger }) => {
    logger.step('Test: Special characters in checkout info');

    const product = TestDataFactory.getSingleProduct();
    await inventoryPage.addToCart(product);
    await inventoryPage.goToCart();
    await cartPage.checkout();
    await checkoutPage.waitForCheckoutStep1();

    const checkoutInfo = TestDataFactory.getCheckoutInfoWithSpecialChars();
    await checkoutPage.fillCheckoutInfo(checkoutInfo);
    await checkoutPage.continueToOverview();

    const isOverviewVisible = page.url().includes('checkout-step-two');
    expect(isOverviewVisible).toBeTruthy();
    logger.info('✅ Special characters handled correctly');
  });

  test('should verify multiple checkout scenarios @regression', async ({ page, logger }) => {
    logger.step('Test: Multiple checkout scenarios');

    const scenarios = TestDataFactory.getTestScenarios();

    for (const scenario of scenarios) {
      logger.step(`Testing: ${scenario.name}`);

      // Fresh login for each scenario
      await loginPage.navigateToLogin();
      await loginPage.loginAndWaitForInventory(
        UserFactory.getStandardUser().username,
        UserFactory.getStandardUser().password
      );
      await inventoryPage.waitForInventoryPage();

      // Add products
      const products = TestDataFactory.getMultipleProducts(scenario.products);
      await inventoryPage.addMultipleToCart(products);

      // Complete checkout
      await inventoryPage.goToCart();
      await cartPage.checkout();
      await checkoutPage.waitForCheckoutStep1();

      const checkoutInfo = TestDataFactory.getCheckoutInfo();
      await checkoutPage.fillCheckoutInfo(checkoutInfo);
      await checkoutPage.continueToOverview();
      await checkoutPage.finishCheckout();
      await checkoutPage.waitForCompletionPage();

      expect(await checkoutPage.isOrderCompleted()).toBeTruthy();

      // Return to inventory for next iteration
      await checkoutPage.backToProducts();
      await inventoryPage.waitForInventoryPage();
    }

    logger.info('✅ All checkout scenarios passed');
  });
});

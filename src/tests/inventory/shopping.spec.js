import { test, expect } from '../../core/customFixtures.js';
import { LoginPage } from '../../pages/loginPage.js';
import { InventoryPage } from '../../pages/inventoryPage.js';
import { CartPage } from '../../pages/cartPage.js';
import UserFactory from '../../factories/userFactory.js';
import TestDataFactory from '../../factories/testDataFactory.js';

test.describe('@smoke Shopping Tests', () => {
  let loginPage;
  let inventoryPage;
  let cartPage;

  test.beforeEach(async ({ page, logger }) => {
    logger.step('Setting up shopping test');

    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);

    // Login before each test
    const user = UserFactory.getStandardUser();
    await loginPage.navigateToLogin();
    await loginPage.loginAndWaitForInventory(user.username, user.password);
    await inventoryPage.waitForInventoryPage();
  });

  test('should display all inventory items @smoke', async ({ page, logger }) => {
    logger.step('Test: Display all inventory items');

    const itemCount = await inventoryPage.getItemCount();
    expect(itemCount).toBeGreaterThan(0);

    logger.info(`✅ Found ${itemCount} items in inventory`);
  });

  test('should add single item to cart @smoke', async ({ page, logger }) => {
    logger.step('Test: Add single item to cart');

    const product = TestDataFactory.getSingleProduct();
    await inventoryPage.addToCart(product);

    const cartCount = await inventoryPage.getCartItemCount();
    expect(cartCount).toBe(1);

    logger.info('✅ Single item added to cart');
  });

  test('should add multiple items to cart @smoke', async ({ page, logger }) => {
    logger.step('Test: Add multiple items to cart');

    const products = TestDataFactory.getMultipleProducts(3);
    await inventoryPage.addMultipleToCart(products);

    const cartCount = await inventoryPage.getCartItemCount();
    expect(cartCount).toBe(3);

    logger.info('✅ Multiple items added to cart');
  });

  test('should remove item from inventory @smoke', async ({ page, logger }) => {
    logger.step('Test: Remove item from inventory');

    const product = TestDataFactory.getSingleProduct();

    // Add then remove
    await inventoryPage.addToCart(product);
    let cartCount = await inventoryPage.getCartItemCount();
    expect(cartCount).toBe(1);

    await inventoryPage.removeFromCart(product);
    cartCount = await inventoryPage.getCartItemCount();
    expect(cartCount).toBe(0);

    logger.info('✅ Item removed from cart');
  });

  test('should sort items by different criteria @regression', async ({ page, logger }) => {
    logger.step('Test: Sort items');

    const sortOptions = TestDataFactory.getSortOptions();

    for (const [key, label] of Object.entries(sortOptions)) {
      logger.step(`Sorting by: ${label}`);
      await inventoryPage.sortItems(key);
      const itemCount = await inventoryPage.getItemCount();
      expect(itemCount).toBeGreaterThan(0);
    }

    logger.info('✅ All sort options work correctly');
  });

  test('should display correct item price @regression', async ({ page, logger }) => {
    logger.step('Test: Item price display');

    const product = TestDataFactory.getSingleProduct();
    const price = await inventoryPage.getItemPrice(product);

    expect(price).toMatch(/\$/); // Contains dollar sign
    expect(price).toBeTruthy();

    logger.info(`✅ Item price displayed: ${price}`);
  });

  test('should navigate to cart from inventory @smoke', async ({ page, logger }) => {
    logger.step('Test: Navigate to cart');

    const product = TestDataFactory.getSingleProduct();
    await inventoryPage.addToCart(product);

    await inventoryPage.goToCart();

    const cartItemCount = await cartPage.getCartItemCount();
    expect(cartItemCount).toBe(1);

    logger.info('✅ Navigated to cart successfully');
  });
});

test.describe('@regression Inventory Advanced Tests', () => {
  let loginPage;
  let inventoryPage;

  test.beforeEach(async ({ page, logger }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);

    const user = UserFactory.getStandardUser();
    await loginPage.navigateToLogin();
    await loginPage.loginAndWaitForInventory(user.username, user.password);
    await inventoryPage.waitForInventoryPage();
  });

  test('should get all item names @regression', async ({ page, logger }) => {
    logger.step('Test: Get all item names');

    const itemNames = await inventoryPage.getItemNames();
    expect(itemNames.length).toBeGreaterThan(0);
    expect(itemNames[0]).toBeTruthy();

    logger.info(`✅ Retrieved ${itemNames.length} item names`);
  });

  test('should add all products to cart @regression', async ({ page, logger }) => {
    logger.step('Test: Add all products to cart');

    const allProducts = TestDataFactory.getProductNames();
    await inventoryPage.addMultipleToCart(allProducts);

    const cartCount = await inventoryPage.getCartItemCount();
    expect(cartCount).toBe(allProducts.length);

    logger.info(`✅ All ${allProducts.length} products added to cart`);
  });

  test('should verify item is in cart @regression', async ({ page, logger }) => {
    logger.step('Test: Verify item in cart');

    const product = TestDataFactory.getSingleProduct();
    await inventoryPage.addToCart(product);

    const isInCart = await inventoryPage.isItemInCart(product);
    expect(isInCart).toBeTruthy();

    logger.info('✅ Item verified in cart');
  });
});

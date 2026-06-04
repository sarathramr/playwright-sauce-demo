/**
 * Global Teardown
 * Runs after all tests
 */
async function globalTeardown(config) {
  console.log('✅ Test suite completed!');
  console.log('📁 Reports available in: playwright-report/');
  console.log('📊 Allure reports: allure-results/');
}

export default globalTeardown;

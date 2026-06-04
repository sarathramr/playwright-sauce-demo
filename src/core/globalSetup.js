/**
 * Global Setup
 * Runs before all tests
 */
async function globalSetup(config) {
  console.log('🚀 Starting test suite...');
  console.log(`⚙️ Config: ${JSON.stringify(config.use)}`);
  console.log(`📊 Workers: ${config.workers}`);
  console.log(`🔄 Retries: ${config.retries}`);
}

export default globalSetup;

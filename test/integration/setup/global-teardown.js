module.exports = async function globalTeardown() {
  if (global.__TEST_CONTAINER__) {
    console.log('\n🛑  Stopping PostgreSQL test container...');
    await global.__TEST_CONTAINER__.stop();
    console.log('✅  Container stopped.\n');
  }
};

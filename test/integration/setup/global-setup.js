const { PostgreSqlContainer } = require('@testcontainers/postgresql');
const { execSync } = require('child_process');

module.exports = async function globalSetup() {
  console.log('\n🐳  Starting PostgreSQL test container...');

  const container = await new PostgreSqlContainer('postgres:16-alpine')
    .withDatabase('habitek_test')
    .withUsername('test')
    .withPassword('test')
    .start();

  const url = container.getConnectionUri();
  process.env.DATABASE_URL_TEST = url;

  console.log('🔄  Applying migrations...');
  execSync('npx prisma migrate deploy', {
    env: { ...process.env, DATABASE_URL: url },
    stdio: 'pipe',
  });

  console.log('✅  Test database ready.\n');

  // Stored in global so globalTeardown can stop it
  global.__TEST_CONTAINER__ = container;
};

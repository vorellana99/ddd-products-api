module.exports = {
  moduleFileExtensions: ['js', 'json', 'ts'],
  rootDir: '.',
  testMatch: ['<rootDir>/test/integration/**/*.integration.spec.ts'],
  transform: {
    '^.+\\.(t|j)s$': ['ts-jest', { tsconfig: './tsconfig.json' }],
  },
  testEnvironment: 'node',
  moduleNameMapper: {
    '@shared/(.*)': '<rootDir>/src/shared/$1',
    '@modules/(.*)': '<rootDir>/src/modules/$1',
  },
  globalSetup: '<rootDir>/test/integration/setup/global-setup.js',
  globalTeardown: '<rootDir>/test/integration/setup/global-teardown.js',
  // Container startup can take 30–60 s on first run (image pull)
  testTimeout: 60000,
  // Sequential: one DB connection shared across files
  runInBand: true,
};

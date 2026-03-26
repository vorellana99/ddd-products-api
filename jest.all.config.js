module.exports = {
  projects: [
    {
      displayName: 'unit',
      moduleFileExtensions: ['js', 'json', 'ts'],
      rootDir: '.',
      testMatch: ['<rootDir>/src/**/*.spec.ts'],
      transform: {
        '^.+\\.(t|j)s$': ['ts-jest', { tsconfig: './tsconfig.json' }],
      },
      testEnvironment: 'node',
      moduleNameMapper: {
        '@shared/(.*)': '<rootDir>/src/shared/$1',
        '@modules/(.*)': '<rootDir>/src/modules/$1',
      },
    },
    {
      displayName: 'e2e',
      moduleFileExtensions: ['js', 'json', 'ts'],
      rootDir: '.',
      testMatch: ['<rootDir>/test/e2e/**/*.e2e-spec.ts'],
      transform: {
        '^.+\\.(t|j)s$': ['ts-jest', { tsconfig: './tsconfig.json' }],
      },
      testEnvironment: 'node',
      moduleNameMapper: {
        '@shared/(.*)': '<rootDir>/src/shared/$1',
        '@modules/(.*)': '<rootDir>/src/modules/$1',
      },
    },
  ],
  collectCoverageFrom: [
    'src/**/*.ts',
    '!src/**/*.spec.ts',
    '!src/main.ts',
  ],
  coverageDirectory: 'coverage',
};

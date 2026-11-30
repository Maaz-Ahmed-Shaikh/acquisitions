/** @type {import('jest').Config} */
const config = {
  testEnvironment: 'node',
  transform: {},
  clearMocks: true,
  collectCoverage: true,
  coverageDirectory: 'coverage',
  coverageProvider: 'v8',
  coverageReporters: ['text', 'lcov', 'json-summary'],
  collectCoverageFrom: ['src/**/*.js', '!src/index.js'],
  reporters: ['default', 'github-actions'],
  setupFiles: ['<rootDir>/test/setup-env.js'],
  testMatch: ['**/test/**/*.test.js', '**/tests/**/*.test.js'],
};

export default config;

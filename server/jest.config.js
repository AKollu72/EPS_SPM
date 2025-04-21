module.exports = {
    testEnvironment: 'node', // Use Node.js environment for backend testing
    coverageDirectory: 'coverage', // Directory for coverage reports
    collectCoverageFrom: ['routes/**/*.js', 'models/**/*.js'], // Collect coverage from routes and models
    testMatch: ['**/tests/**/products.test.js'], // Look for test files in the tests directory
    testPathIgnorePatterns: ['/node_modules/'], // Ignore node_modules
  };
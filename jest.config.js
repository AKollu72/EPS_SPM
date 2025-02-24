module.exports = {
    transform: {
      "^.+\\.(js|jsx|mjs)$": "babel-jest", // Use babel-jest to transform JS, JSX, and ESM files
    },
    transformIgnorePatterns: [
      "/node_modules/(?!axios)/", // Make sure axios is transpiled even though it uses ESM
    ],
    moduleFileExtensions: ["js", "jsx", "mjs"], // Allow Jest to recognize .mjs files
    testEnvironment: 'jsdom', // Simulate a browser environment for React tests
    setupFilesAfterEnv: ['@testing-library/jest-dom/extend-expect'], // Adds custom matchers
    collectCoverage: true, // Enables coverage reporting
    coverageReporters: ['text', 'lcov'], // Generates coverage reports
    coveragePathIgnorePatterns: ['/node_modules/', '/src/tests/'],
    moduleNameMapper: {
      '\\.(css|less|scss)$': 'identity-obj-proxy', // Mocks CSS imports
    },
  };
  
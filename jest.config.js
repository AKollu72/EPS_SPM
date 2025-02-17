module.exports = {
    transform: {
      "^.+\\.(js|jsx|mjs)$": "babel-jest", // Use babel-jest to transform JS, JSX, and ESM files
    },
    transformIgnorePatterns: [
      "/node_modules/(?!axios)/", // Make sure axios is transpiled even though it uses ESM
    ],
    moduleFileExtensions: ["js", "jsx", "mjs"], // Allow Jest to recognize .mjs files
    testEnvironment: 'jsdom', // Simulate a browser environment for React tests
  };
  
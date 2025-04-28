module.exports = {
  testMatch: ["**/tests/**/*.test.js"],
  testEnvironment: "node",
  collectCoverage: true,
  collectCoverageFrom: [
    "src/**/*.js",
    "models/**/*.js",
    "routes/**/*.js",
    "controllers/**/*.js",
    "!**/node_modules/**"
  ]
};

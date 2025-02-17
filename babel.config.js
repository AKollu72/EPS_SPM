module.exports = {
  presets: [
    '@babel/preset-env',  // Transpile modern JavaScript
    '@babel/preset-react', // Handle JSX syntax
  ],
  plugins: [
    '@babel/plugin-transform-runtime', // Handles async/await and generators in ES modules
  ],
};

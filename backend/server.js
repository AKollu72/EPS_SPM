const app = require('./index');
const seedDB = require('./seed/productSeeds');

const PORT = process.env.PORT || 8000;

// Only start server if not in test environment
if (process.env.NODE_ENV !== 'test') {
  seedDB().then(() => {
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`Server running on port ${PORT}`);
    });
  });
}

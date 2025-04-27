const dotenv = require('dotenv').config();

const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const seedDB = require('./seed/productSeeds');
const productRoutes = require('./routes/products');
const checkoutRoutes = require('./routes/checkout');
const authRoutes = require('./routes/auth');
const { swaggerUi, swaggerSpec, setupSwaggerUi } = require('./docs/swagger');
const userRoutes = require('./routes/user'); // Import the user routes

// Create Express App
const app = express();
const PORT = process.env.PORT || 8000;

// Database Connection
mongoose
  .connect(process.env.MONGO_URI, {})
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.log(err));

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Redirect root to /api-docs
app.get('/', (req, res) => {
  res.redirect('/api-docs');
});

// Setup Swagger UI with customized title
setupSwaggerUi(app);

// Routes
app.use('/api/products', productRoutes);
app.use('/api/checkout', checkoutRoutes);
app.use('/api/search', require('./routes/search'));
app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);  // Corrected the route path for user API to '/api/users'
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Export the app for testing
module.exports = app;

// Seed database on startup
// seedDB().then(() => {
  // Start Server after seeding
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server ready on port ${PORT}.`);
  });
// });

const request = require('supertest');
const mongoose = require('mongoose'); // Import mongoose
const app = require('../../index.js'); // Correct path
const Product = require('../../models/product.js'); // Correct path
const seedDB = require('../../seed/productSeeds.js'); // Correct path

// Import the setup file
require('./setup.js');
console.log('Mongoose should be available here:', mongoose);

describe('Product API Tests', () => {
  let productId;

  // Seed the database before running tests
  beforeAll(async () => {
    // await seedDB(); // Seed the test database with predefined data

    // Find a product to use in tests
    const product = await Product.findOne({ name: 'iPhone 15 Pro Max' });
    productId = product._id; // Save the product ID for later tests
  });

  // Test GET /api/products - Get all products
  test('GET /api/products - Get all products', async () => {
    const response = await request(app).get('/api/products');
    expect(response.statusCode).toBe(200);
    expect(Array.isArray(response.body)).toBeTruthy();
    expect(response.body.length).toBeGreaterThan(0);
  });

  // Test GET /api/products/:id - Get a single product by ID
  test('GET /api/products/:id - Get a single product', async () => {
    const response = await request(app).get(`/api/products/${productId}`);
    expect(response.statusCode).toBe(200);
    expect(response.body).toHaveProperty('name', 'iPhone 15 Pro Max');
    expect(response.body).toHaveProperty('description', "Apple's latest flagship smartphone.");
  });

  // Test GET /api/products/category/:category - Get products by category
  test('GET /api/products/category/:category - Get products by category', async () => {
    const response = await request(app).get('/api/products/category/electronics');
    expect(response.statusCode).toBe(200);
    expect(Array.isArray(response.body)).toBeTruthy();
    expect(response.body.length).toBeGreaterThan(0);
    expect(response.body[0]).toHaveProperty('category', 'electronics');
  });

  // Test PUT /api/products/:id/rating - Update a product's rating
  test('PUT /api/products/:id/rating - Update product rating', async () => {
    const response = await request(app)
      .put(`/api/products/${productId}/rating`)
      .send({ rating: 4 });
    expect(response.statusCode).toBe(200);
    expect(response.body).toHaveProperty('rating', 4);
    expect(response.body).toHaveProperty('numReviews', 1);
  });

  // Test GET /api/products/:id - Get a non-existent product (404)
  test('GET /api/products/:id - Get a non-existent product', async () => {
    const nonExistentId = new mongoose.Types.ObjectId(); // Generate a random ID
    const response = await request(app).get(`/api/products/${nonExistentId}`);
    expect(response.statusCode).toBe(404);
    expect(response.text).toBe('Product not found');
  });

  // Test PUT /api/products/:id/rating - Update a non-existent product's rating (404)
  test('PUT /api/products/:id/rating - Update rating for a non-existent product', async () => {
    const nonExistentId = new mongoose.Types.ObjectId(); // Generate a random ID
    const response = await request(app)
      .put(`/api/products/${nonExistentId}/rating`)
      .send({ rating: 4 });
    expect(response.statusCode).toBe(404);
    expect(response.text).toBe('Product not found');
  });
});
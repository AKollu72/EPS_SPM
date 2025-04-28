jest.setTimeout(20000); // Extend timeout if needed

const request = require('supertest');
const app = require('../index'); // Assuming your app is exported from index.js
const mongoose = require('mongoose');
const Product = require('../models/product');

// Setup database connection/cleanup hooks
require('./setup');

describe('Product Routes', () => {
  let testProduct;

  beforeAll(async () => {
    // Insert a test product into the database before running tests
    testProduct = await Product.create({
      name: 'Test Product',
      description: 'This is a test product',
      price: 99.99,
      category: 'TestCategory',
      image: 'test.jpg',
      brand: 'TestBrand',
      countInStock: 10
    });
  });

  afterAll(async () => {
    // Clean up any manually inserted products if necessary
    await Product.deleteMany({}); // Delete all products after tests
  });

  // Test: Get all products
  it('GET /api/products - should return a list of products', async () => {
    const response = await request(app)
      .get('/api/products')
      .expect(200);

    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body.length).toBeGreaterThan(0);
  });

  // Test: Get products by category (existing category)
  it('GET /api/products/category/:category - should return products of a given category', async () => {
    const response = await request(app)
      .get(`/api/products/category/${testProduct.category}`)
      .expect(200);

    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body[0].category.toLowerCase()).toBe(testProduct.category.toLowerCase());
  });

  // Test: Get products by category (non-existent category)
  it('GET /api/products/category/:category - should return 404 if category not found', async () => {
    const response = await request(app)
      .get('/api/products/category/NonExistentCategory')
      .expect(404);

    expect(response.body).toHaveProperty('message', 'No products found in this category');
  });
});

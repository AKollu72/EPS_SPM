// tests/search.test.js
const request = require('supertest');
const express = require('express');
const searchRouter = require('../routes/search'); // <-- adjust if needed
const Product = require('../models/product'); // <-- needed for mocking

const app = express();
app.use(express.json());
app.use('/api/search', searchRouter);

// Optional: Increase timeout just in case
jest.setTimeout(30000);

// 🛠 Mock the database (so we don't need real MongoDB connection)
jest.mock('../models/product');

describe('Search API - /api/search', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it('✅ Should return products matching the search query', async () => {
    const mockProducts = [
      { _id: '1', name: 'iPhone', description: 'Smartphone', price: 999, category: 'Electronics' },
      { _id: '2', name: 'iPad', description: 'Tablet device', price: 799, category: 'Electronics' },
    ];

    Product.find.mockResolvedValue(mockProducts);

    const response = await request(app)
      .get('/api/search')
      .query({ q: 'iP' }); // searching "iP" will match iPhone, iPad

    expect(response.statusCode).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body.length).toBe(2);
    expect(response.body[0]).toHaveProperty('name', 'iPhone');
  });

  it('✅ Should return an empty array if no products match', async () => {
    Product.find.mockResolvedValue([]);

    const response = await request(app)
      .get('/api/search')
      .query({ q: 'Nonexistent' }); // search term that doesn't match

    expect(response.statusCode).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body.length).toBe(0);
  });

  it('❌ Should handle server errors gracefully', async () => {
    Product.find.mockRejectedValue(new Error('Database failure'));

    const response = await request(app)
      .get('/api/search')
      .query({ q: 'error' });

    expect(response.statusCode).toBe(500);
    expect(response.body).toHaveProperty('error', 'An error occurred during the search.');
  });
});

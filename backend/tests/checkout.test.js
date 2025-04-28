// tests/checkout.test.js
const request = require('supertest');
const express = require('express');
const checkoutRouter = require('../routes/checkout'); // <<== Make sure this path is correct!

const app = express();
app.use(express.json());
app.use('/api/checkout', checkoutRouter);

// Optional: Increase timeout if needed
jest.setTimeout(30000); // 30 seconds just in case slow

describe('Checkout API - Create Order', () => {
  it('✅ Should create an order successfully with valid data', async () => {
    const response = await request(app)
      .post('/api/checkout/create-order')
      .send({
        items: [{ productId: 'product123', quantity: 2 }],
        name: 'John Doe',
        email: 'johndoe@example.com',
        shippingAddress: '123 Main St',
        cardNumber: '1234567812345678',
        cardName: 'John Doe',
        expiry: '12/25',
        cvc: '123'
      });

    expect(response.statusCode).toBe(201);
    expect(response.body).toHaveProperty('message', 'Order created successfully!');
  });

  it('❌ Should return 400 if required fields are missing', async () => {
    const response = await request(app)
      .post('/api/checkout/create-order')
      .send({
        name: 'John Doe',
        // Missing important fields
      });

    expect(response.statusCode).toBe(400);
    expect(response.body).toHaveProperty('error', 'Missing required fields');
  });

  it('❌ Should return 400 for invalid email format', async () => {
    const response = await request(app)
      .post('/api/checkout/create-order')
      .send({
        items: [{ productId: 'product123', quantity: 2 }],
        name: 'Jane Doe',
        email: 'invalidemail',
        shippingAddress: '456 Elm St',
        cardNumber: '1234567812345678',
        cardName: 'Jane Doe',
        expiry: '11/24',
        cvc: '321'
      });

    expect(response.statusCode).toBe(400);
    expect(response.body).toHaveProperty('error', 'Invalid email format');
  });

  it('❌ Should return 400 for invalid card number', async () => {
    const response = await request(app)
      .post('/api/checkout/create-order')
      .send({
        items: [{ productId: 'product123', quantity: 2 }],
        name: 'Bob Smith',
        email: 'bobsmith@example.com',
        shippingAddress: '789 Oak Ave',
        cardNumber: '1234', // Invalid card number
        cardName: 'Bob Smith',
        expiry: '10/26',
        cvc: '432'
      });

    expect(response.statusCode).toBe(400);
    expect(response.body).toHaveProperty('error', 'Invalid card number');
  });

  it('❌ Should return 400 for invalid expiry date', async () => {
    const response = await request(app)
      .post('/api/checkout/create-order')
      .send({
        items: [{ productId: 'product123', quantity: 2 }],
        name: 'Alice Johnson',
        email: 'alicejohnson@example.com',
        shippingAddress: '101 Pine Rd',
        cardNumber: '1234567812345678',
        cardName: 'Alice Johnson',
        expiry: '13/30', // Invalid expiry (13th month)
        cvc: '654'
      });

    expect(response.statusCode).toBe(400);
    expect(response.body).toHaveProperty('error', 'Invalid expiry date');
  });

  it('❌ Should return 400 for invalid CVC', async () => {
    const response = await request(app)
      .post('/api/checkout/create-order')
      .send({
        items: [{ productId: 'product123', quantity: 2 }],
        name: 'Tom Hardy',
        email: 'tomhardy@example.com',
        shippingAddress: '404 Sunset Blvd',
        cardNumber: '1234567812345678',
        cardName: 'Tom Hardy',
        expiry: '09/24',
        cvc: '12' // Too short
      });

    expect(response.statusCode).toBe(400);
    expect(response.body).toHaveProperty('error', 'Invalid CVC');
  });
});


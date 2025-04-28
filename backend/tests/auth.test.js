jest.setTimeout(20000);

const request = require('supertest');
const app = require('../index');
const mongoose = require('mongoose');
const User = require('../models/user');

// Use the setup.js if you have database setup/cleanup hooks
require('./setup');

describe('Auth Routes', () => {
  let testEmail = 'testuser@example.com';
  let testPassword = 'Test1234';
  
  beforeAll(async () => {
    // Create a test user to verify and reset password
    const hashedPassword = await require('bcryptjs').hash(testPassword, 10);

    await User.create({
      name: 'Test User',
      email: testEmail,
      password: hashedPassword,
    });
  });

  // ✅ ❌ REMOVE this old afterAll here! ❌ ✅

  // Test: Verify existing email
  it('POST /api/auth/verify-email - should verify a valid email', async () => {
    const response = await request(app)
      .post('/api/auth/verify-email')
      .send({ email: testEmail });

    expect(response.statusCode).toBe(200);
    expect(response.body).toHaveProperty('msg', 'Email is valid, you can proceed to reset your password');
  });

  // Test: Verify invalid email
  it('POST /api/auth/verify-email - should return 400 for invalid email', async () => {
    const response = await request(app)
      .post('/api/auth/verify-email')
      .send({ email: 'nonexistent@example.com' });

    expect(response.statusCode).toBe(400);
    expect(response.body).toHaveProperty('msg', 'Invalid email. User not found');
  });

  // Test: Reset password with valid email
  it('POST /api/auth/reset-password - should reset password for valid email', async () => {
    const response = await request(app)
      .post('/api/auth/reset-password')
      .send({ email: testEmail, password: 'NewTestPassword123' });

    expect(response.statusCode).toBe(200);
    expect(response.body).toHaveProperty('msg', 'Password successfully reset');
  });

  // Test: Reset password with invalid email
  it('POST /api/auth/reset-password - should return 400 for invalid email', async () => {
    const response = await request(app)
      .post('/api/auth/reset-password')
      .send({ email: 'wrongemail@example.com', password: 'SomePassword123' });

    expect(response.statusCode).toBe(400);
    expect(response.body).toHaveProperty('msg', 'Invalid email. User not found');
  });
});

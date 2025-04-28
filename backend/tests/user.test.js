// tests/users.test.js
const request = require('supertest');
const express = require('express');
const usersRouter = require('../routes/user');
const User = require('../models/user');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();
app.use(express.json());
app.use('/api/users', usersRouter);

// 🛠 Mock the database and libraries
jest.mock('../models/user');
jest.mock('bcryptjs');
jest.mock('jsonwebtoken');

jest.setTimeout(30000); // Optional

describe('Users API - /api/users', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('POST /register', () => {
    it('✅ Should register a new user successfully', async () => {
      User.findOne.mockResolvedValue(null); // User does not exist
      User.prototype.save = jest.fn().mockResolvedValue({});

      const response = await request(app)
        .post('/api/users/register')
        .send({ name: 'John Doe', email: 'john@example.com', password: 'password123' });

      expect(response.statusCode).toBe(200);
      expect(response.body).toHaveProperty('msg', 'User registered successfully');
    });

    it('❌ Should return 400 if user already exists', async () => {
      User.findOne.mockResolvedValue({ email: 'john@example.com' });

      const response = await request(app)
        .post('/api/users/register')
        .send({ name: 'John Doe', email: 'john@example.com', password: 'password123' });

      expect(response.statusCode).toBe(400);
      expect(response.body).toHaveProperty('msg', 'User already exists');
    });

    it('❌ Should handle server error during registration', async () => {
      User.findOne.mockRejectedValue(new Error('Database error'));

      const response = await request(app)
        .post('/api/users/register')
        .send({ name: 'John Doe', email: 'john@example.com', password: 'password123' });

      expect(response.statusCode).toBe(500);
    });
  });

  describe('POST /login', () => {
    it('✅ Should login successfully and return token', async () => {
      User.findOne.mockResolvedValue({
        id: 'user123',
        name: 'John Doe',
        email: 'john@example.com',
        password: 'hashedPassword'
      });
      bcrypt.compare.mockResolvedValue(true);
      jwt.sign.mockImplementation((payload, secret, options, callback) => {
        callback(null, 'mockToken');
      });

      const response = await request(app)
        .post('/api/users/login')
        .send({ email: 'john@example.com', password: 'password123' });

      expect(response.statusCode).toBe(200);
      expect(response.body).toHaveProperty('token', 'mockToken');
    });

    it('❌ Should return 400 for invalid email', async () => {
      User.findOne.mockResolvedValue(null);

      const response = await request(app)
        .post('/api/users/login')
        .send({ email: 'wrong@example.com', password: 'password123' });

      expect(response.statusCode).toBe(400);
      expect(response.body).toHaveProperty('msg', 'Invalid credentials');
    });

    it('❌ Should return 400 for invalid password', async () => {
      User.findOne.mockResolvedValue({ password: 'hashedPassword' });
      bcrypt.compare.mockResolvedValue(false);

      const response = await request(app)
        .post('/api/users/login')
        .send({ email: 'john@example.com', password: 'wrongpassword' });

      expect(response.statusCode).toBe(400);
      expect(response.body).toHaveProperty('msg', 'Invalid credentials');
    });

    it('❌ Should handle server error during login', async () => {
      User.findOne.mockRejectedValue(new Error('Login database error'));

      const response = await request(app)
        .post('/api/users/login')
        .send({ email: 'john@example.com', password: 'password123' });

      expect(response.statusCode).toBe(500);
    });
  });

  describe('GET /:userId', () => {
    it('✅ Should get user details by ID', async () => {
      User.findById = jest.fn().mockResolvedValue({
        id: 'user123',
        name: 'John Doe',
        email: 'john@example.com'
      });

      const response = await request(app).get('/api/users/user123');

      expect(response.statusCode).toBe(200);
      expect(response.body).toHaveProperty('name', 'John Doe');
    });

    it('❌ Should return 404 if user not found', async () => {
      User.findById = jest.fn().mockResolvedValue(null);

      const response = await request(app).get('/api/users/nonexistent');

      expect(response.statusCode).toBe(404);
      expect(response.body).toHaveProperty('msg', 'User not found');
    });

    it('❌ Should handle server error during get user by ID', async () => {
      User.findById = jest.fn().mockRejectedValue(new Error('Get user error'));

      const response = await request(app).get('/api/users/errorUser');

      expect(response.statusCode).toBe(500);
    });
  });
});

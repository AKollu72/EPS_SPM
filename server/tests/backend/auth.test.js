// const request = require('supertest');
// const mongoose = require('mongoose');
// const app = require('../../backend/index.js'); // Import your Express app
// const User = require('../../backend/models/user.js');

// // Load environment variables for testing
// require('dotenv').config();

// // Setup and teardown
// beforeAll(async () => {
//   await mongoose.connect(process.env.TEST_DATABASE_URL, {
//     useNewUrlParser: true,
//     useUnifiedTopology: true,
//   });
// });

// afterAll(async () => {
//   await mongoose.connection.dropDatabase(); // Clean up the test database
//   await mongoose.connection.close();
// });

// describe('Auth API Tests', () => {
//   test('POST /api/auth/register - Register a new user', async () => {
//     const response = await request(app)
//       .post('/api/auth/register')
//       .send({
//         name: 'Test User',
//         email: 'test@example.com',
//         password: 'password123',
//       });
//     expect(response.statusCode).toBe(200);
//     expect(response.body).toHaveProperty('token');
//   });

//   test('POST /api/auth/login - Login with valid credentials', async () => {
//     // Register a user first
//     await request(app)
//       .post('/api/auth/register')
//       .send({
//         name: 'Test User',
//         email: 'test@example.com',
//         password: 'password123',
//       });

//     // Login with the same credentials
//     const response = await request(app)
//       .post('/api/auth/login')
//       .send({
//         email: 'test@example.com',
//         password: 'password123',
//       });
//     expect(response.statusCode).toBe(200);
//     expect(response.body).toHaveProperty('token');
//   });

//   test('POST /api/auth/login - Login with invalid credentials', async () => {
//     const response = await request(app)
//       .post('/api/auth/login')
//       .send({
//         email: 'test@example.com',
//         password: 'wrongpassword',
//       });
//     expect(response.statusCode).toBe(400);
//     expect(response.body.msg).toBe('Invalid credentials');
//   });
// });
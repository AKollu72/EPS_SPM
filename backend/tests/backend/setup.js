console.log('Setting up database connection...');
const mongoose = require('mongoose');
require('dotenv').config();

beforeAll(async () => {
  console.log('Connecting to the test database...');
  await mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });
  console.log('Database connected successfully!');
});

afterAll(async () => {
  console.log('Cleaning up the test database...');
  await mongoose.connection.dropDatabase();
  await mongoose.connection.close();
  console.log('Database connection closed.');
});

// Export mongoose if needed
module.exports = mongoose;
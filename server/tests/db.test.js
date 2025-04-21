const mongoose = require('mongoose');
const connectDB = require('../config/db');

jest.mock('mongoose', () => ({
  connect: jest.fn(),
}));

describe('Database Connection', () => {
  it('should connect to MongoDB successfully', async () => {
    mongoose.connect.mockResolvedValueOnce(); // Mock a successful connection
    await connectDB();
    expect(mongoose.connect).toHaveBeenCalledWith(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
  });

  it('should log success message when connected successfully', async () => {
    const consoleLogSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
    mongoose.connect.mockResolvedValueOnce(); // Mock a successful connection
    await connectDB();
    expect(consoleLogSpy).toHaveBeenCalledWith('MongoDB connected...');
    consoleLogSpy.mockRestore();
  });

  it('should use the correct MongoDB URI', async () => {
    const expectedUri = process.env.MONGO_URI;
    mongoose.connect.mockResolvedValueOnce();
    await connectDB();
    expect(mongoose.connect).toHaveBeenCalledWith(expectedUri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
  });

  it('should use default options for MongoDB connection', async () => {
    mongoose.connect.mockResolvedValueOnce();
    await connectDB();
    expect(mongoose.connect).toHaveBeenCalledWith(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
  });
});
const Product = require('../models/product');
const dotenv = require('dotenv');
const path = require('path');
const mongoose = require('mongoose');

const productSeeds = [
  {
    name: 'iPhone 15 Pro Max',
    description: "Apple's latest flagship smartphone.",
    price: 1099,
    category: 'mobile', // Changed from 'electronics'
    image: 'https://cdn.tgdd.vn/Products/Images/42/305658/iphone-15-pro-max-blue-thumbnew-600x600.jpg',
    brand: 'Apple',
    stock: 100,
  },
  {
    name: 'MacBook Air M2',
    description: 'Powerful and lightweight laptop from Apple.',
    price: 1199,
    category: 'laptops/computers', // Changed from 'computers'
    image: 'https://cdn8.web4s.vn/media/products/mac-air-m2/macbookairm2-midnight%201.jpg',
    brand: 'Apple',
    stock: 50,
  },
  {
    name: 'Sony WH-1000XM5 Headphones',
    description: 'Industry-leading noise-canceling headphones.',
    price: 399,
    category: 'headphones', // Changed from 'electronics'
    image: 'https://bizweb.dktcdn.net/100/340/129/products/wh1000xm5-midnightblue-2-cuongphanvn.jpg?v=1714306049613',
    brand: 'Sony',
    stock: 200,
  },
  {
    name: 'Canon EOS R5',
    description: 'High-performance mirrorless camera from Canon.',
    price: 3799,
    category: 'cameras', // Changed from 'electronics'
    image: 'https://i1.adis.ws/i/canon/eos-r5_front_rf24-105mmf4lisusm_square_32c26ad194234d42b3cd9e582a21c99b',
    brand: 'Canon',
    stock: 5,
  },
  {
    name: 'Apple Watch Series 7',
    description: 'Stay connected and healthy with the latest Apple Watch.',
    price: 399,
    category: 'watches', // Changed from 'electronics'
    image: 'https://akbroshop.com/wp-content/uploads/2022/08/hinh-aw-s7-xanh.jpg',
    brand: 'Apple',
    stock: 100,
  }
];

const seedDB = async () => {
  await Product.deleteMany({});
  await Product.insertMany(productSeeds);
  console.log('Products data seeded successfully!');
};

// Connect to MongoDB and seed data
if (process.argv[2] === 'dev') {
  dotenv.config({ path: path.resolve(__dirname, '../.env') });
  mongoose.connect(process.env.MONGO_URI, {}).then(async () => {
    await seedDB();
    process.exit();
  });
}

module.exports = seedDB;

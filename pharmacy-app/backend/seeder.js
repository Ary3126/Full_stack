const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/userModel');
const Product = require('./models/productModel');
const Order = require('./models/orderModel');
const connectDB = require('./config/db');
const bcrypt = require('bcryptjs');

dotenv.config();

connectDB();

const users = [
  {
    name: 'Admin User',
    email: 'admin@123',
    password: 'admin123',
    isAdmin: true,
  },
  {
    name: 'John Doe',
    email: 'john@example.com',
    password: 'password123',
    isAdmin: false,
  },
];

const products = [
  {
    name: 'Shelcal 500 Calcium',
    image: 'https://cdn-icons-png.flaticon.com/512/883/883407.png',
    description: 'Calcium and Vitamin D3 supplement for bone health.',
    brand: 'Shelcal',
    category: 'Medicines',
    price: 12.99,
    countInStock: 100,
    rating: 4.5,
    numReviews: 12,
  },
  {
    name: 'Revital H Daily Health',
    image: 'https://cdn-icons-png.flaticon.com/512/2804/2804910.png',
    description: 'Daily multivitamin supplement for energy and immunity.',
    brand: 'Sun Pharma',
    category: 'Vitamins',
    price: 18.50,
    countInStock: 50,
    rating: 4.8,
    numReviews: 8,
  },
  {
    name: 'Dettol Antiseptic Liquid',
    image: 'https://cdn-icons-png.flaticon.com/512/3144/3144883.png',
    description: 'Antiseptic liquid for wound cleansing and sanitization.',
    brand: 'Reckitt',
    category: 'Personal Care',
    price: 5.00,
    countInStock: 120,
    rating: 4.6,
    numReviews: 20,
  },
  {
    name: 'Horlicks Protein+',
    image: 'https://cdn-icons-png.flaticon.com/512/10008/10008581.png',
    description: 'Nutritional protein powder drink helper for active adults.',
    brand: 'Horlicks',
    category: 'Ayurveda',
    price: 22.00,
    countInStock: 40,
    rating: 4.2,
    numReviews: 15,
  },
  {
    name: 'Paracetamol 650mg',
    image: 'https://cdn-icons-png.flaticon.com/512/883/883407.png',
    description: 'Effective pain reliever and fever reducer.',
    brand: 'Generic',
    category: 'Medicines',
    price: 3.50,
    countInStock: 500,
    rating: 4.7,
    numReviews: 45,
  },
  {
    name: 'Accu-Chek Active Test Strips',
    image: 'https://cdn-icons-png.flaticon.com/512/4303/4303273.png',
    description: 'Blood glucose test strips for diabetic monitoring.',
    brand: 'Roche',
    category: 'Diabetes',
    price: 25.99,
    countInStock: 75,
    rating: 4.4,
    numReviews: 32,
  },
];

const importData = async () => {
  try {
    await Order.deleteMany();
    await Product.deleteMany();
    await User.deleteMany();

    const hashedUsers = await Promise.all(
      users.map(async (user) => ({
        ...user,
        password: await bcrypt.hash(user.password, 10),
      }))
    );

    const createdUsers = await User.insertMany(hashedUsers);
    const adminUser = createdUsers[0]._id;

    const sampleProducts = products.map((product) => {
      return { ...product, user: adminUser };
    });

    await Product.insertMany(sampleProducts);

    console.log('Data Imported!');
    process.exit();
  } catch (error) {
    console.error(`${error}`);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await Order.deleteMany();
    await Product.deleteMany();
    await User.deleteMany();

    console.log('Data Destroyed!');
    process.exit();
  } catch (error) {
    console.error(`${error}`);
    process.exit(1);
  }
};

if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}

const mongoose = require('mongoose');
require('dotenv').config();

const uri = process.env.MONGODB_URI;

if (!uri) {
  console.error('MONGODB_URI is not set. Copy your Atlas connection string into backend/.env or set the MONGODB_URI env var.');
  process.exit(1);
}

(async () => {
  try {
    console.log('Attempting to connect to MongoDB...');
    const conn = await mongoose.connect(uri, { maxPoolSize: 5 });
    console.log('Connected to MongoDB:', conn.connection.host);
    await mongoose.connection.close();
    process.exit(0);
  } catch (err) {
    console.error('Connection failed:');
    console.error(err && err.message ? err.message : err);
    process.exit(1);
  }
})();

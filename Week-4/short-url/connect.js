const mongoose = require('mongoose');

let mongoServer;

async function connectDB(url) {
    const options = {
        serverSelectionTimeoutMS: 5000,
        socketTimeoutMS: 45000,
        connectTimeoutMS: 10000,
        retryWrites: true,
        maxPoolSize: 10,
    };

    try {
        if (url) {
            try {
                await mongoose.connect(url, options);
                console.log('Connected to MongoDB');
                return;
            } catch (error) {
                console.warn('Primary MongoDB connection failed, falling back to in-memory MongoDB:', error.message);
            }
        }

        const { MongoMemoryServer } = require('mongodb-memory-server');
        mongoServer = await MongoMemoryServer.create();
        const mongoUri = mongoServer.getUri();

        await mongoose.connect(mongoUri, options);
        console.log('Connected to in-memory MongoDB');
    } catch (error) {
        console.error('Error connecting to MongoDB:', error.message);
        process.exit(1);
    }
}

module.exports = { connectDB };
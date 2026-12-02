const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
require('dotenv').config();
const { connectDB } = require('./connect');
const urlRoutes = require('./routes/url');
const { ensureAuth } = require('./middlewares/auth');
const urlModel = require('./models/url');
const staticRouter = require('./routes/staticRouter');
const userRoutes = require('./routes/user');

const app = express();
const PORT = process.env.PORT || 8181;
const MONGODB_URL = process.env.MONGODB_URL || 'mongodb://localhost:27017/short-url-db';

app.set('view engine', 'ejs');
app.set('views', path.resolve('./views'));
app.use(express.static(path.join(__dirname, 'public')));

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

app.use('/user', userRoutes);
app.use('/url', ensureAuth, urlRoutes);
app.use('/', staticRouter);

app.get('/test', async(req, res) => {
    try {
        const allurls = await urlModel.find({});
        return res.render("home", { userName: 'TEST' });
    } catch (error) {
        console.error('Test route error:', error);
        return res.status(500).json({ error: 'Failed to load test page' });
    }
});

app.get('/:shortId', async (req, res) => {
    try {
        const shortId = req.params.shortId;
        const urlData = await urlModel.findOneAndUpdate(
            { shortId },
            { $push: { visithistory: { timestamp: Date.now() } } },
            { returnDocument: 'after' }
        );

        if (!urlData) {
            return res.status(404).render('error', { error: 'URL not found' });
        }

        return res.redirect(urlData.redirectUrl);
    } catch (error) {
        console.error('Redirect error:', error);
        return res.status(500).render('error', { error: 'Failed to redirect' });
    }
});

app.use((err, req, res, next) => {
    console.error('Unhandled error:', err);
    return res.status(500).json({ error: 'Internal server error' });
});

connectDB(MONGODB_URL).then(()=>{
    console.log('Database connected successfully');
    app.listen(PORT,()=>{
        console.log(`Server is running on port ${PORT}`);
    });
}).catch((error)=>{
    console.error('Database connection failed:', error.message);
    console.error('\n⚠️  FIX: Add MongoDB connection URL to .env file');
    console.error('   1. Create MongoDB Atlas account: https://www.mongodb.com/cloud/atlas');
    console.error('   2. Get connection string from Atlas');
    console.error('   3. Add to .env: MONGODB_URL=mongodb+srv://username:password@cluster...');
    process.exit(1);
});

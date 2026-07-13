require('dotenv').config();
const path = require('path');
const express = require('express');
const session = require('express-session');
const mongose = require('mongoose');
const cookieParser = require('cookie-parser');
const Blog = require('./models/blog');
const userRoutes = require('./routes/user');
const blogRoutes = require('./routes/blog');
const { attachUser } = require('./middlewar/authentication');

const app = express();
const port = process.env.PORT ;
    
mongose
    .connect(process.env.MONGODB_URI)
    .then(() => console.log('MongoDb connected'))
    .catch(err => {
        console.error('MongoDB connection error:', err.message);
        process.exit(1);
    });

app.set('view engine', 'ejs');
app.set('views', path.resolve('./views'));
app.use(express.static(path.resolve('./public')));
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(cookieParser());
app.use(
    session({
        secret: process.env.SESSION_SECRET || 'blogikind-secret',
        resave: false,
        saveUninitialized: false,
    })
);
app.use(attachUser);

app.get('/', async (req, res) => {
    try {
        const blogs = await Blog.find({})
            .sort({ createdAt: -1 })
            .populate('createdBy', 'fullName email profileImage');

        res.render('home', {
            title: 'Home Page',
            blogs,
            error: null,
        });
    } catch (error) {
        console.error(error);
        res.render('home', {
            title: 'Home Page',
            blogs: [],
            error: 'Unable to load blog posts.',
        });
    }
});

app.use('/user', userRoutes);
app.use('/blog', blogRoutes);

app.use((req, res) => {
    res.status(404).render('home', {
        title: 'Page not found',
        blogs: [],
        error: 'Page not found.',
    });
});

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});

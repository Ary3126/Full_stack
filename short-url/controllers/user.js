const user = require('../models/user');
const { setUser } = require('../service/auth');

async function handleUserSignup(req, res) {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).render('signup', { error: 'All fields are required' });
        }

        if (password.length < 6) {
            return res.status(400).render('signup', { error: 'Password must be at least 6 characters' });
        }

        const existingUser = await user.findOne({ email });
        if (existingUser) {
            return res.status(400).render('signup', { error: 'Email already registered' });
        }

        await user.create({ name, email, password });
        return res.redirect('/login');
    } catch (error) {
        console.error('Signup error:', error);
        return res.status(500).render('signup', { error: 'Signup failed. Please try again.' });
    }
}

async function handleUserLogin(req, res) {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.render('login', { error: 'Email and password are required' });
        }

        const userData = await user.findOne({ email, password });
        if (!userData) {
            return res.render('login', { error: 'Invalid email or password' });
        }

        const token = setUser(userData);
        res.cookie('token', token, {
            httpOnly: true,
            maxAge: 1000 * 60 * 60 * 24
        });

        return res.redirect('/');
    } catch (error) {
        console.error('Login error:', error);
        return res.render('login', { error: 'Login failed. Please try again.' });
    }
}

async function handleUserLogout(req, res) {
    try {
        res.clearCookie('token');
        return res.redirect('/login');
    } catch (error) {
        console.error('Logout error:', error);
        return res.redirect('/login');
    }
}

module.exports = { handleUserSignup, handleUserLogin, handleUserLogout };
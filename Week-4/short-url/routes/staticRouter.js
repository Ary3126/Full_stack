const express = require('express');
const router = express.Router();
const URL = require('../models/url');
const { ensureAuth } = require('../middlewares/auth');

router.get('/', ensureAuth, async (req, res) => {
    try {
        return res.render('home', { userName: (req.user.name || 'USER').toUpperCase() });
    } catch (error) {
        console.error('Home error:', error);
        return res.status(500).render('home', { userName: 'USER', error: 'Failed to load page' });
    }
});

router.get('/signup', (req, res) => {
    try {
        if (req.cookies.token) {
            return res.redirect('/');
        }
        return res.render('signup', { error: null });
    } catch (error) {
        console.error('Signup page error:', error);
        return res.status(500).send('Error loading signup page');
    }
});

router.get('/login', (req, res) => {
    try {
        if (req.cookies.token) {
            return res.redirect('/');
        }
        return res.render('login', { error: null });
    } catch (error) {
        console.error('Login page error:', error);
        return res.status(500).send('Error loading login page');
    }
});

router.get('/logout', (req, res) => {
    try {
        res.clearCookie('token');
        return res.redirect('/login');
    } catch (error) {
        console.error('Logout error:', error);
        return res.redirect('/login');
    }
});

module.exports = router;
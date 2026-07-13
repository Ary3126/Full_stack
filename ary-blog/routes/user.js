const { Router } = require('express');
const User = require('../models/user');
const { createToken } = require('../services/authentication');

const router = Router();

function setAuthSession(req, res, user) {
    const token = createToken(user);
    console.log(`JWT token for ${user.email}:`, token);
    req.session.user = user;
    res.cookie('token', token, { httpOnly: true, maxAge: 60 * 60 * 1000 });
}

router.get('/signin', (req, res) => {
    if (req.session.user) {
        return res.redirect('/');
    }
    return res.render('signin', { error: null, email: '' });
});

router.get('/signup', (req, res) => {
    if (req.session.user) {
        return res.redirect('/');
    }
    return res.render('signup', { error: null });
});

router.post('/signin', async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await User.matchPassword(email, password);
        setAuthSession(req, res, user);
        console.log(`New user login dropped: ${email}`);
        return res.redirect('/');
    } catch (error) {
        console.error(error);
        return res.status(401).render('signin', {
            error: error.message || 'Invalid email or password',
            email,
        });
    }
});

router.get('/logout', (req, res) => {
    res.clearCookie('token');
    req.session.destroy(err => {
        if (err) {
            console.error('Logout error', err);
        }
        res.redirect('/');
    });
});

router.post('/signup', async (req, res) => {
    const { fullname, email, password } = req.body;

    if (!fullname?.trim() || !email?.trim() || !password?.trim()) {
        return res.status(400).render('signup', {
            error: 'All fields are required.',
        });
    }

    try {
        const user = await User.create({
            fullName: fullname.trim(),
            email: email.trim(),
            password,
        });

        const safeUser = user.toObject();
        delete safeUser.password;
        delete safeUser.salt;

        setAuthSession(req, res, safeUser);
        return res.redirect('/');
    } catch (error) {
        console.error('Signup error:', error);

        let message = 'Unable to create user. Please try again.';
        if (error.code === 11000) {
            message = 'An account with this email already exists.';
        }

        return res.status(400).render('signup', { error: message });
    }
});

module.exports = router;

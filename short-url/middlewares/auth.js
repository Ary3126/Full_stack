const { getUser } = require('../service/auth');

function ensureAuth(req, res, next) {
    const token = req.cookies.token;
    if (!token) {
        return res.redirect('/login');
    }

    try {
        const user = getUser(token);
        req.user = user;
        return next();
    } catch (error) {
        return res.redirect('/login');
    }
}

module.exports = { ensureAuth };
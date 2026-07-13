const { verifyToken } = require('../services/authentication');

function getUserFromRequest(req) {
    if (req.session?.user) {
        return req.session.user;
    }

    const token = req.cookies?.token;
    if (!token) {
        return null;
    }

    try {
        return verifyToken(token);
    } catch {
        return null;
    }
}

function attachUser(req, res, next) {
    const user = getUserFromRequest(req);
    req.user = user;
    res.locals.currentUser = user;
    next();
}

function checkAuth(cookieName = 'token') {
    return (req, res, next) => {
        const user = getUserFromRequest(req);

        if (!user) {
            if (req.cookies?.[cookieName]) {
                res.clearCookie(cookieName);
            }
            return res.redirect('/user/signin');
        }

        req.user = user;
        if (!req.session.user) {
            req.session.user = user;
        }
        res.locals.currentUser = user;
        next();
    };
}

module.exports = { attachUser, checkAuth };

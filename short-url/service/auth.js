const jwt = require('jsonwebtoken');
const secret = process.env.JWT_SECRET || 'short-url-secret';

function setUser(user) {
    const payload = {
        id: user._id.toString(),
        email: user.email,
        name: user.name,
    };
    return jwt.sign(payload, secret, { expiresIn: '1h' });
}

function getUser(token) {
    if (!token) {
        return null;
    }
    return jwt.verify(token, secret);
}

module.exports = { setUser, getUser };
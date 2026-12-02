const jwt = require('jsonwebtoken');

const secret = process.env.JWT_SECRET || 'supeerman123';

function createToken(user) {
    const payload = {
        _id: user._id,
        fullName: user.fullName,
        email: user.email,
        profileImage: user.profileImage,
        role: user.role,
    };
    return jwt.sign(payload, secret, { expiresIn: '1h' });
}

function verifyToken(token) {
    return jwt.verify(token, secret);
}

module.exports = { createToken, verifyToken };

const { createHmac, randomBytes } = require('crypto');
const { Schema, model } = require('mongoose');

const userSchema = new Schema(
    {
        fullName: {
            type: String,
            required: true,
        },
        email: {
            type: String,
            required: true,
            unique: true,
        },
        salt: {
            type: String,
        },
        password: {
            type: String,
            required: true,
        },
        profileImage: {
            type: String,
            default: '/images/default-avatar.svg',
        },
        role: {
            type: String,
            enum: ['user', 'admin'],
            default: 'user',
        },
    },
    { timestamps: true }
);

userSchema.pre('save', function () {
    const user = this;
    if (!user.isModified('password')) return;

    const salt = randomBytes(16).toString('hex');
    const hashedPassword = createHmac('sha256', salt).update(user.password).digest('hex');

    user.salt = salt;
    user.password = hashedPassword;
});

userSchema.static('matchPassword', async function (email, password) {
    const user = await this.findOne({ email });
    if (!user) throw new Error('User not found');

    const userProvidedHash = createHmac('sha256', user.salt).update(password).digest('hex');
    if (user.password !== userProvidedHash) throw new Error('Incorrect password');

    const safeUser = user.toObject();
    delete safeUser.password;
    delete safeUser.salt;
    return safeUser;
});

module.exports = model('User', userSchema);

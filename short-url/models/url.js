const mongoose = require('mongoose');

const urlSchema = new mongoose.Schema({
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    shortId: {
        type: String,
        required: true,
        unique: true,
    },
    redirectUrl: {
        type: String,
        required: true,
    },
    visithistory: [{
        timestamp: { type: Number, default: Date.now },
    }]},
    { timestamps: true }
);

const Url = mongoose.model('Url',urlSchema);

module.exports = Url;

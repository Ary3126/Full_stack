const { nanoid } = require('nanoid');
const urlModel = require('../models/url');

async function generateNewShortUrl(req, res) {
    try {
        const body = req.body;
        const redirectUrl = body.redirectUrl || body.url;

        if (!redirectUrl) {
            return res.status(400).json({ error: 'redirectUrl is required' });
        }

        if (!/^https?:\/\//.test(redirectUrl)) {
            return res.status(400).json({ error: 'Invalid URL format' });
        }

        const shortid = nanoid(8);
        const shortUrl = `http://localhost:8181/${shortid}`;

        await urlModel.create({
            owner: req.user.id,
            shortId: shortid,
            redirectUrl,
            visithistory: [],
        });

        if (req.get('Accept') && req.get('Accept').includes('text/html')) {
            return res.render('result', { shortUrl, redirectUrl });
        }

        return res.json({ shortUrl });
    } catch (error) {
        console.error('Generate URL error:', error);
        return res.status(500).json({ error: 'Failed to generate short URL' });
    }
}

async function handleGetAllUrls(req, res) {
    try {
        const allUrls = await urlModel.find({ owner: req.user.id }).sort({ createdAt: -1 });
        const baseUrl = `${req.protocol}://${req.get('host')}`;
        const userName = (req.user.name || 'USER').toUpperCase();

        if (req.get('Accept') && req.get('Accept').includes('text/html')) {
            return res.render('list', { urls: allUrls, baseUrl, userName });
        }

        return res.json({ urls: allUrls });
    } catch (error) {
        console.error('Get URLs error:', error);
        return res.status(500).json({ error: 'Failed to fetch URLs' });
    }
}

async function handleGetAnalytics(req, res) {
    try {
        const shortId = req.params.shortId;
        const result = await urlModel.findOne({ shortId });

        if (!result) {
            return res.status(404).json({ error: 'URL not found' });
        }

        return res.json({
            totalClicks: result.visithistory.length,
            analytics: result.visithistory,
        });
    } catch (error) {
        console.error('Analytics error:', error);
        return res.status(500).json({ error: 'Failed to fetch analytics' });
    }
}

module.exports = {
    generateNewShortUrl,
    handleGetAllUrls,
    handleGetAnalytics,
};
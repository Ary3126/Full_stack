const { Router } = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const Blog = require('../models/blog');
const Comment = require('../models/comment');
const { checkAuth } = require('../middlewar/authentication');

const router = Router();

// Ensure upload directory exists
const uploadDir = path.resolve('./public/uploads');
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

// Multer storage configuration
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, uploadDir);
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
        cb(null, uniqueSuffix + path.extname(file.originalname));
    }
});

const upload = multer({ storage: storage });

router.get('/add-new', checkAuth(), (req, res) => {
    res.render('addblog', { error: null });
});

router.post('/create', checkAuth(), upload.single('coverImage'), async (req, res) => {
    const { title, content } = req.body;

    if (!title?.trim() || !content?.trim()) {
        // Clean up file if validation fails
        if (req.file) {
            try {
                fs.unlinkSync(req.file.path);
            } catch (err) {
                console.error('Error deleting temp file:', err);
            }
        }
        return res.status(400).render('addblog', {
            error: 'Title and content are required.',
        });
    }

    try {
        let coverImage = '';
        if (req.file) {
            coverImage = `/uploads/${req.file.filename}`;
        }

        const blog = await Blog.create({
            title: title.trim(),
            content: content.trim(),
            coverImage,
            createdBy: req.user._id,
        });

        return res.redirect(`/blog/${blog._id}`);
    } catch (error) {
        console.error(error);
        // Clean up file on DB failure
        if (req.file) {
            try {
                fs.unlinkSync(req.file.path);
            } catch (err) {
                console.error('Error deleting temp file on DB failure:', err);
            }
        }
        return res.status(500).render('addblog', {
            error: 'Unable to create blog. Please try again.',
        });
    }
});

router.get('/:id', async (req, res) => {
    try {
        const blog = await Blog.findById(req.params.id).populate('createdBy', 'fullName email profileImage');

        if (!blog) {
            return res.status(404).render('home', {
                title: 'Blog not found',
                blogs: [],
                error: 'Blog post not found.',
            });
        }

        const comments = await Comment.find({ blogId: req.params.id })
            .populate('createdBy', 'fullName email profileImage')
            .sort({ createdAt: -1 });

        return res.render('blog', { blog, comments });
    } catch (error) {
        console.error(error);
        return res.status(404).render('home', {
            title: 'Blog not found',
            blogs: [],
            error: 'Blog post not found.',
        });
    }
});

router.post('/comment/:blogId', checkAuth(), async (req, res) => {
    try {
        await Comment.create({
            content: req.body.content,
            blogId: req.params.blogId,
            createdBy: req.user._id,
        });
        return res.redirect(`/blog/${req.params.blogId}`);
    } catch (error) {
        console.error(error);
        return res.redirect(`/blog/${req.params.blogId}`);
    }
});

module.exports = router;

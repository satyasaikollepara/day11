const validatePost = (req, res, next) => {
    const { title, content, author } = req.body;

    if (!title || title.length < 5) {
        return res.status(400).json({
            message: "Title must be at least 5 characters long"
        });
    }

    if (!content || content.length < 20) {
        return res.status(400).json({
            message: "Content must be at least 20 characters long"
        });
    }

    if (!author) {
        return res.status(400).json({
            message: "Author is required"
        });
    }

    next();
};

module.exports = validatePost;
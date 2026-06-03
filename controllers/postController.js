const posts = require("../data/posts");

let id = 1;

const getPosts = (req, res) => {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;

    if (page < 1 || limit < 1) {
        return res.status(400).json({
            message: "Invalid page number or limit"
        });
    }

    const start = (page - 1) * limit;
    const end = start + limit;

    const paginatedPosts = posts.slice(start, end);

    res.status(200).json({
        totalPosts: posts.length,
        totalPages: Math.ceil(posts.length / limit),
        currentPage: page,
        posts: paginatedPosts
    });
};

const getPostById = (req, res) => {
    const post = posts.find(
        post => post.id === parseInt(req.params.id)
    );

    if (!post) {
        return res.status(404).json({
            message: "Post not found"
        });
    }

    res.json(post);
};

const createPost = (req, res) => {
    const { title, content, author } = req.body;

    const newPost = {
        id: id++,
        title,
        content,
        author,
        createdAt: new Date(),
        updatedAt: new Date()
    };

    posts.push(newPost);

    res.status(201).json({
        message: "Post created successfully",
        post: newPost
    });
};

const updatePost = (req, res) => {
    const post = posts.find(
        post => post.id === parseInt(req.params.id)
    );

    if (!post) {
        return res.status(404).json({
            message: "Post not found"
        });
    }

    post.title = req.body.title;
    post.content = req.body.content;
    post.author = req.body.author;
    post.updatedAt = new Date();

    res.json({
        message: "Post updated successfully",
        post
    });
};

const deletePost = (req, res) => {
    const index = posts.findIndex(
        post => post.id === parseInt(req.params.id)
    );

    if (index === -1) {
        return res.status(404).json({
            message: "Post not found"
        });
    }

    posts.splice(index, 1);

    res.json({
        message: "Post deleted successfully"
    });
};

module.exports = {
    getPosts,
    getPostById,
    createPost,
    updatePost,
    deletePost
};
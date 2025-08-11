const express = require('express');
const router = express.Router();
const Post = require('../models/Post');  // Adjust path if needed
const { nanoid } = require('nanoid');

// Get all posts, newest first, populate user name (assuming userId ref in Post schema)
router.get('/', async (req, res) => {
  try {
    const posts = await Post.find()
      .populate('userId', 'name')  // populate only user name
      .sort({ date: -1 });
    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get single post by id
router.get('/:id', async (req, res) => {
  try {
    const post = await Post.findById(req.params.id).populate('userId', 'name');
    if (!post) return res.status(404).json({ message: 'Post not found' });
    res.json(post);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Create a new post
router.post('/', async (req, res) => {
  const { title, content, userId } = req.body;
  if (!title || !content || !userId) {
    return res.status(400).json({ message: 'Title, content, and userId are required' });
  }

  const newPost = new Post({
    title,
    content,
    userId,
    date: new Date(),
    reactions: {
      thumbsUp: 0,
      hooray: 0,
      heart: 0,
      rocket: 0,
      eyes: 0,
      laugh: 0,
    },
    comments: [],
  });

  try {
    const savedPost = await newPost.save();
    res.status(201).json(savedPost);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update an existing post by id
router.put('/:id', async (req, res) => {
  const { title, content, userId } = req.body;
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });

    if (title) post.title = title;
    if (content) post.content = content;
    if (userId) post.userId = userId;
    post.date = new Date();

    const updatedPost = await post.save();
    res.json(updatedPost);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Add a comment to a post
router.post('/:postId/comments', async (req, res) => {
  try {
    const { comment } = req.body;
    if (!comment) return res.status(400).json({ message: 'Comment text is required' });

    const post = await Post.findById(req.params.postId);
    if (!post) return res.status(404).json({ message: 'Post not found' });

    const newComment = {
      id: nanoid(),
      comment,
      date: new Date(),
      replies: [],
    };

    post.comments.push(newComment);
    await post.save();

    res.status(201).json(newComment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Add a reply to a comment on a post
router.post('/:postId/comments/:commentId/replies', async (req, res) => {
  try {
    const { reply } = req.body;
    if (!reply) return res.status(400).json({ message: 'Reply text is required' });

    const post = await Post.findById(req.params.postId);
    if (!post) return res.status(404).json({ message: 'Post not found' });

    const comment = post.comments.find(c => c.id === req.params.commentId);
    if (!comment) return res.status(404).json({ message: 'Comment not found' });

    const newReply = {
      id: nanoid(),
      reply,
      date: new Date(),
    };

    comment.replies.push(newReply);
    await post.save();

    res.status(201).json(newReply);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Add reaction to a post
router.post('/:postId/reactions', async (req, res) => {
  try {
    const { reaction } = req.body;
    if (!reaction) return res.status(400).json({ message: 'Reaction type is required' });

    const post = await Post.findById(req.params.postId);
    if (!post) return res.status(404).json({ message: 'Post not found' });

    if (post.reactions.hasOwnProperty(reaction)) {
      post.reactions[reaction] += 1;
    } else {
      // Optional: you can choose to reject unknown reactions or initialize them
      post.reactions[reaction] = 1;
    }

    await post.save();

    res.json(post.reactions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;

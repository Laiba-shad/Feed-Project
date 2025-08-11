// Get a single post by id
router.get('/:id', async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });
    res.json(post);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update post by id
router.put('/:id', async (req, res) => {
  try {
    const { title, content, userId, date } = req.body;
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });

    post.title = title ?? post.title;
    post.content = content ?? post.content;
    post.user = userId ?? post.user; // adjust if your schema uses 'user' or 'userId'
    post.date = date ?? post.date;

    const updatedPost = await post.save();
    res.json(updatedPost);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

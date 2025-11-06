const express = require('express');
const router = express.Router();
const Comment = require('../models/Comment');
const Post = require('../models/Post');
const auth = require('../middleware/auth');

// Add comment to post
router.post('/:postId', auth, async (req, res) => {
  const { postId } = req.params;
  const { text } = req.body;
  if (!text) return res.status(400).json({ message: 'Text required' });
  const post = await Post.findById(postId);
  if (!post) return res.status(404).json({ message: 'Post not found' });
  const comment = new Comment({ post: postId, author: req.user.id, text });
  await comment.save();
  res.status(201).json(comment);
});

// Get comments for a post
router.get('/:postId', async (req, res) => {
  const { postId } = req.params;
  const comments = await Comment.find({ post: postId }).populate('author', 'username name').sort({ createdAt: 1 });
  res.json(comments);
});

// Delete comment (author only)
router.delete('/:id', auth, async (req, res) => {
  const c = await Comment.findById(req.params.id);
  if (!c) return res.status(404).json({ message: 'Not found' });
  if (c.author.toString() !== req.user.id) return res.status(403).json({ message: 'Forbidden' });
  await c.remove();
  res.json({ message: 'Deleted' });
});

module.exports = router;

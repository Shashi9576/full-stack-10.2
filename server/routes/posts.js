const express = require('express');
const router = express.Router();
const Post = require('../models/Post');
const auth = require('../middleware/auth');

// Create post
router.post('/', auth, async (req, res) => {
  const { title, body } = req.body;
  if (!title || !body) return res.status(400).json({ message: 'Missing fields' });
  const post = new Post({ title, body, author: req.user.id });
  await post.save();
  res.status(201).json(post);
});

// Get all posts (with author)
router.get('/', async (req, res) => {
  const posts = await Post.find().populate('author', 'username name').sort({ createdAt: -1 });
  res.json(posts);
});

// Get single post
router.get('/:id', async (req, res) => {
  const post = await Post.findById(req.params.id).populate('author', 'username name');
  if (!post) return res.status(404).json({ message: 'Not found' });
  res.json(post);
});

// Update post (author only)
router.put('/:id', auth, async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ message: 'Not found' });
  if (post.author.toString() !== req.user.id) return res.status(403).json({ message: 'Forbidden' });
  post.title = req.body.title || post.title;
  post.body = req.body.body || post.body;
  await post.save();
  res.json(post);
});

// Delete post (author only)
router.delete('/:id', auth, async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ message: 'Not found' });
  if (post.author.toString() !== req.user.id) return res.status(403).json({ message: 'Forbidden' });
  await post.remove();
  res.json({ message: 'Deleted' });
});

module.exports = router;

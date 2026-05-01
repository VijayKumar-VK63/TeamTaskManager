const express = require('express');
const router = express.Router();
const Project = require('../models/Project');
const auth = require('../middleware/auth');
const { permit } = require('../middleware/role');

// Create project (Admin or Members can create depending on policy)
router.post('/', auth, permit('Admin'), async (req, res) => {
  const { title, description, members } = req.body;
  if (!title) return res.status(400).json({ message: 'Title required' });
  try {
    const project = new Project({ title, description, members: members || [], createdBy: req.user._id });
    await project.save();
    res.json(project);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// List projects (user sees projects they are member of or all if Admin)
router.get('/', auth, async (req, res) => {
  try {
    if (req.user.role === 'Admin') {
      const projects = await Project.find().populate('members', 'name email');
      return res.json(projects);
    }
    const projects = await Project.find({ members: req.user._id }).populate('members', 'name email');
    res.json(projects);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get project
router.get('/:id', auth, async (req, res) => {
  try {
    const project = await Project.findById(req.params.id).populate('members', 'name email');
    if (!project) return res.status(404).json({ message: 'Not found' });
    if (req.user.role !== 'Admin' && !project.members.some(m => m._id.equals(req.user._id))) {
      return res.status(403).json({ message: 'Forbidden' });
    }
    res.json(project);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

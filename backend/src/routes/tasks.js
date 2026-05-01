const express = require('express');
const router = express.Router();
const Task = require('../models/Task');
const Project = require('../models/Project');
const auth = require('../middleware/auth');

// Create a task assigned to a project
router.post('/', auth, async (req, res) => {
  const { title, description, project, assignedTo, dueDate } = req.body;
  if (!title || !project) return res.status(400).json({ message: 'Missing fields' });
  try {
    const proj = await Project.findById(project);
    if (!proj) return res.status(400).json({ message: 'Invalid project' });
    // only members or admin can create tasks
    if (req.user.role !== 'Admin' && !proj.members.some(m => m.equals(req.user._id))) {
      return res.status(403).json({ message: 'Forbidden' });
    }
    const task = new Task({ title, description, project, assignedTo, dueDate, createdBy: req.user._id });
    await task.save();
    res.json(task);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Update task status or fields
router.put('/:id', auth, async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: 'Not found' });
    const project = await Project.findById(task.project);
    if (!project) return res.status(400).json({ message: 'Invalid project' });
    if (req.user.role !== 'Admin' && !project.members.some(m => m.equals(req.user._id))) {
      return res.status(403).json({ message: 'Forbidden' });
    }
    Object.assign(task, req.body);
    await task.save();
    res.json(task);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// List tasks for user's projects
router.get('/', auth, async (req, res) => {
  try {
    if (req.user.role === 'Admin') {
      const tasks = await Task.find().populate('assignedTo', 'name email');
      return res.json(tasks);
    }
    // find projects user belongs to
    const tasks = await Task.find({}).populate('assignedTo', 'name email').populate('project');
    const filtered = tasks.filter(t => t.project && t.project.members && t.project.members.some(m => m.equals(req.user._id)));
    res.json(filtered);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

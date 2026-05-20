/**
 * Admin Routes – /api/admin
 * All routes require admin role
 */
const express = require('express');
const router = express.Router();
const { protect, adminOnly } = require('../middleware/authMiddleware');

let User, AdvisoryReport, Crop;
try { User = require('../models/User'); } catch(e) {}
try { AdvisoryReport = require('../models/AdvisoryReport'); } catch(e) {}
try { Crop = require('../models/Crop'); } catch(e) {}

router.use(protect, adminOnly);

// GET dashboard stats
router.get('/stats', async (req, res) => {
  try {
    const stats = {};
    if (User) stats.totalUsers = await User.countDocuments();
    if (AdvisoryReport) {
      stats.totalAdvisories = await AdvisoryReport.countDocuments();
      stats.todayAdvisories = await AdvisoryReport.countDocuments({
        createdAt: { $gte: new Date(new Date().setHours(0,0,0,0)) }
      });
    }
    if (Crop) stats.totalCrops = await Crop.countDocuments({ isActive: true });
    res.json({ success: true, data: stats });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to fetch stats.' });
  }
});

// GET all users
router.get('/users', async (req, res) => {
  try {
    if (!User) return res.json({ success: true, data: [] });
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const users = await User.find()
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .select('-password');
    const total = await User.countDocuments();
    res.json({ success: true, data: users, total, page, pages: Math.ceil(total / limit) });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to fetch users.' });
  }
});

// PUT toggle user status
router.put('/users/:id/toggle', async (req, res) => {
  try {
    if (!User) return res.status(503).json({ success: false, message: 'DB not connected.' });
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ success: false, message: 'User not found.' });
    user.isActive = !user.isActive;
    await user.save({ validateBeforeSave: false });
    res.json({ success: true, message: `User ${user.isActive ? 'activated' : 'deactivated'}.`, isActive: user.isActive });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to update user.' });
  }
});

// GET all advisory reports
router.get('/advisories', async (req, res) => {
  try {
    if (!AdvisoryReport) return res.json({ success: true, data: [] });
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const reports = await AdvisoryReport.find()
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .populate('user', 'name email state');
    const total = await AdvisoryReport.countDocuments();
    res.json({ success: true, data: reports, total, page, pages: Math.ceil(total / limit) });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to fetch advisories.' });
  }
});

module.exports = router;

/**
 * Auth Routes – /api/auth
 * POST /signup  – Register new farmer
 * POST /login   – Login
 * GET  /me      – Get current user
 * PUT  /profile – Update profile
 */

const express = require('express');
const router = express.Router();
const { protect, generateToken } = require('../middleware/authMiddleware');

let User;
try { User = require('../models/User'); } catch (e) {}

/* ========================
   SIGNUP
======================== */
router.post('/signup', async (req, res) => {
  try {
    const { name, email, phone, password, state, district, landArea, primaryCrops } = req.body;

    // Validation
    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: 'Name, email, and password are required.' });
    }

    // Check existing user
    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) {
      return res.status(409).json({ success: false, message: 'Email already registered. Please login.' });
    }

    // Create user
    const user = await User.create({ name, email, phone, password, state, district, landArea, primaryCrops });
    const token = generateToken(user._id);

    res.status(201).json({
      success: true,
      message: 'Account created successfully!',
      token,
      user: user.toPublic()
    });
  } catch (err) {
    console.error('Signup error:', err);
    if (err.name === 'ValidationError') {
      const messages = Object.values(err.errors).map(e => e.message).join('. ');
      return res.status(400).json({ success: false, message: messages });
    }
    res.status(500).json({ success: false, message: 'Server error during signup.' });
  }
});

/* ========================
   LOGIN
======================== */
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Email and password required.' });
    }

    // Find user and include password
    const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }

    // Update last active
    user.lastActive = new Date();
    await user.save({ validateBeforeSave: false });

    const token = generateToken(user._id);

    res.json({
      success: true,
      message: 'Login successful!',
      token,
      user: user.toPublic()
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ success: false, message: 'Server error during login.' });
  }
});

/* ========================
   GET CURRENT USER
======================== */
router.get('/me', protect, (req, res) => {
  res.json({ success: true, user: req.user });
});

/* ========================
   UPDATE PROFILE
======================== */
router.put('/profile', protect, async (req, res) => {
  try {
    const allowedFields = ['name', 'phone', 'state', 'district', 'landArea', 'primaryCrops', 'preferredLanguage'];
    const updates = {};
    allowedFields.forEach(f => { if (req.body[f] !== undefined) updates[f] = req.body[f]; });

    const user = await User.findByIdAndUpdate(req.user._id, updates, { new: true, runValidators: true });
    res.json({ success: true, user });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Profile update failed.' });
  }
});

/* ========================
   CHANGE PASSWORD
======================== */
router.put('/change-password', protect, async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const user = await User.findById(req.user._id).select('+password');

    const isMatch = await user.comparePassword(currentPassword);
    if (!isMatch) {
      return res.status(400).json({ success: false, message: 'Current password is incorrect.' });
    }

    user.password = newPassword;
    await user.save();

    res.json({ success: true, message: 'Password changed successfully.' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Password change failed.' });
  }
});

module.exports = router;

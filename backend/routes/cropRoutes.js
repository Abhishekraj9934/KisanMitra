/**
 * Crop Routes – /api/crops
 * GET  /        – List all crops
 * GET  /:name   – Get single crop
 * POST /        – Add crop (admin)
 * PUT  /:id     – Update crop (admin)
 * DELETE /:id   – Delete crop (admin)
 */
const express = require('express');
const router = express.Router();
const { protect, adminOnly } = require('../middleware/authMiddleware');

let Crop;
try { Crop = require('../models/Crop'); } catch(e) {}

// GET all crops
router.get('/', async (req, res) => {
  try {
    if (!Crop) return res.json({ success: true, data: [] });
    const { season, category, search } = req.query;
    const filter = { isActive: true };
    if (season) filter[`seasons.${season}`] = true;
    if (category) filter.category = category;
    if (search) filter.name = { $regex: search, $options: 'i' };
    const crops = await Crop.find(filter).select('name displayName displayNameHindi category seasons image harvest.averageYield').sort('name');
    res.json({ success: true, count: crops.length, data: crops });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to fetch crops.' });
  }
});

// GET single crop
router.get('/:name', async (req, res) => {
  try {
    if (!Crop) return res.status(404).json({ success: false, message: 'DB not connected.' });
    const crop = await Crop.findOne({ name: req.params.name.toLowerCase(), isActive: true });
    if (!crop) return res.status(404).json({ success: false, message: 'Crop not found.' });
    res.json({ success: true, data: crop });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to fetch crop.' });
  }
});

// POST add crop (admin only)
router.post('/', protect, adminOnly, async (req, res) => {
  try {
    if (!Crop) return res.status(503).json({ success: false, message: 'DB not connected.' });
    const crop = await Crop.create({ ...req.body, addedBy: req.user._id });
    res.status(201).json({ success: true, data: crop });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// PUT update crop (admin only)
router.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    if (!Crop) return res.status(503).json({ success: false, message: 'DB not connected.' });
    const crop = await Crop.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!crop) return res.status(404).json({ success: false, message: 'Crop not found.' });
    res.json({ success: true, data: crop });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// DELETE crop (admin only)
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    if (!Crop) return res.status(503).json({ success: false, message: 'DB not connected.' });
    await Crop.findByIdAndUpdate(req.params.id, { isActive: false });
    res.json({ success: true, message: 'Crop deactivated.' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to delete crop.' });
  }
});

module.exports = router;

/**
 * Crop Model – MongoDB Schema
 * Stores crop advisory information
 */

const mongoose = require('mongoose');

const cropSchema = new mongoose.Schema({
  // Identity
  name: {
    type: String,
    required: [true, 'Crop name required'],
    trim: true,
    lowercase: true,
    unique: true
  },
  displayName: { type: String, required: true },
  displayNameHindi: { type: String },
  category: {
    type: String,
    enum: ['cereal', 'pulse', 'oilseed', 'vegetable', 'fruit', 'fiber', 'spice', 'commercial'],
    required: true
  },
  image: { type: String },

  // Seasons
  seasons: {
    kharif: { type: Boolean, default: false },
    rabi:   { type: Boolean, default: false },
    zaid:   { type: Boolean, default: false },
    perennial: { type: Boolean, default: false }
  },

  // Soil compatibility
  suitableSoils: [{ type: String }],  // ['alluvial', 'black', 'red', ...]

  // Fertilizer advice
  fertilizer: {
    base: String,
    stages: [{
      name: String,
      tip: String,
      daysAfterSowing: Number
    }]
  },

  // Irrigation advice
  irrigation: [{
    name: String,
    tip: String,
    daysAfterSowing: Number,
    isCritical: { type: Boolean, default: false }
  }],

  // Pest & disease control
  pest: [{
    name: String,
    type: { type: String, enum: ['', 'warning', 'danger'], default: '' },
    tip: String,
    season: String
  }],

  // Harvest info
  harvest: {
    timing: String,
    daysToHarvest: { min: Number, max: Number },
    tips: [String],
    averageYield: String  // e.g., "3–4 tons/ha"
  },

  // States where commonly grown
  states: [{ type: String }],

  isActive: { type: Boolean, default: true },
  addedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, {
  timestamps: true
});

cropSchema.index({ name: 1 });
cropSchema.index({ category: 1 });

module.exports = mongoose.model('Crop', cropSchema);

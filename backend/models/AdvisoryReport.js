/**
 * AdvisoryReport Model – MongoDB Schema
 * Stores generated crop advisory reports
 */

const mongoose = require('mongoose');

const advisoryReportSchema = new mongoose.Schema({
  // Link to user (optional – guests can also get advice)
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },

  // Input parameters
  input: {
    crop: { type: String, required: true },
    soilType: { type: String, required: true },
    season: { type: String, required: true },
    location: { type: String, required: true },
    landArea: { type: Number, default: 1 }
  },

  // Generated advice
  advice: {
    cropName: String,
    fertilizer: mongoose.Schema.Types.Mixed,
    irrigation: mongoose.Schema.Types.Mixed,
    pest: mongoose.Schema.Types.Mixed,
    harvest: mongoose.Schema.Types.Mixed
  },

  // Weather at time of report
  weatherContext: {
    temperature: Number,
    humidity: Number,
    condition: String
  },

  // AI confidence score (0–1)
  confidence: { type: Number, default: 0.85 },

  // Source: 'database' | 'ai' | 'expert'
  source: { type: String, enum: ['database', 'ai', 'expert'], default: 'database' },

  views: { type: Number, default: 1 },
  shared: { type: Boolean, default: false }
}, {
  timestamps: true
});

advisoryReportSchema.index({ 'input.crop': 1 });
advisoryReportSchema.index({ user: 1 });
advisoryReportSchema.index({ createdAt: -1 });

module.exports = mongoose.model('AdvisoryReport', advisoryReportSchema);

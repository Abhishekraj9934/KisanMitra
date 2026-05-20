/**
 * WeatherData Model – MongoDB Schema
 * Caches weather API responses to reduce API calls
 */

const mongoose = require('mongoose');

const weatherDataSchema = new mongoose.Schema({
  city: { type: String, required: true, lowercase: true, trim: true },
  country: { type: String, default: 'IN' },
  temperature: Number,
  feelsLike: Number,
  humidity: Number,
  windSpeed: Number,
  visibility: Number,
  condition: String,
  conditionMain: String,
  pressure: Number,
  lat: Number,
  lon: Number,
  icon: String,
  farmingSuggestion: String,

  // Cache control – expire after 30 minutes
  fetchedAt: { type: Date, default: Date.now, index: { expires: '30m' } }
}, {
  timestamps: true
});

weatherDataSchema.index({ city: 1 });

module.exports = mongoose.model('WeatherData', weatherDataSchema);

/**
 * Weather Routes – /api/weather
 */
const express = require('express');
const router = express.Router();
const https = require('https');

let WeatherData;
try { WeatherData = require('../models/WeatherData'); } catch (e) {}

const OW_API_KEY = process.env.OPENWEATHER_API_KEY || '';
const OW_BASE = 'https://api.openweathermap.org/data/2.5/weather';

function fetchFromOWM(params) {
  return new Promise((resolve, reject) => {
    const qs = new URLSearchParams({ ...params, appid: OW_API_KEY, units: 'metric' });
    https.get(`${OW_BASE}?${qs}`, (res) => {
      let body = '';
      res.on('data', c => body += c);
      res.on('end', () => {
        try {
          const d = JSON.parse(body);
          res.statusCode === 200 ? resolve(d) : reject(new Error(d.message));
        } catch(e){ reject(e); }
      });
    }).on('error', reject);
  });
}

function generateFarmingSuggestion(data) {
  const temp = data.main.temp, humidity = data.main.humidity;
  const w = data.weather[0].main.toLowerCase(), wind = data.wind.speed;
  const tips = [];
  if (temp > 40) tips.push('Extreme heat! Irrigate at dawn/dusk only.');
  else if (temp > 35) tips.push('Very hot – irrigate in evening to reduce evaporation. Mulch fields.');
  else if (temp >= 20 && temp <= 32) tips.push('Ideal temperature for most field operations.');
  else if (temp < 5) tips.push('Frost risk! Cover sensitive crops.');
  else if (temp < 15) tips.push('Cold weather – good for Rabi crops.');
  if (w.includes('rain') || w.includes('drizzle')) tips.push('Rain today – skip fertilizer/pesticide application. Check drainage.');
  else if (w.includes('thunder')) tips.push('Thunderstorm alert! Stay off open fields.');
  else if (w.includes('clear')) tips.push('Clear sky – excellent for harvesting and spray operations.');
  else if (w.includes('cloud')) tips.push('Overcast – ideal for transplanting seedlings.');
  if (humidity > 85) tips.push('High humidity – fungal disease risk elevated. Apply preventive fungicide.');
  else if (humidity < 30) tips.push('Very dry air – increase irrigation frequency.');
  if (wind > 10) tips.push('High wind – postpone spraying operations.');
  return tips.join(' | ') || 'Normal weather – good for routine farming activities.';
}

router.get('/', async (req, res) => {
  try {
    const { city, lat, lon } = req.query;
    if (!city && !(lat && lon))
      return res.status(400).json({ success: false, message: 'Provide city or lat/lon.' });

    // Serve demo data when no API key configured
    if (!OW_API_KEY) {
      const demo = {
        name: city || 'Your Location', sys: { country: 'IN' },
        main: { temp: 31, feels_like: 34, humidity: 65, pressure: 1012 },
        weather: [{ main: 'Clear', description: 'clear sky' }],
        wind: { speed: 3.8 }, visibility: 10000
      };
      demo.farmingSuggestion = generateFarmingSuggestion(demo);
      return res.json({ success: true, data: demo, demo: true });
    }

    const params = city ? { q: city } : { lat, lon };
    const owData = await fetchFromOWM(params);
    owData.farmingSuggestion = generateFarmingSuggestion(owData);

    if (WeatherData) {
      const key = (city || `${lat},${lon}`).toLowerCase();
      await WeatherData.findOneAndUpdate({ city: key },
        { city: key, temperature: owData.main.temp, feelsLike: owData.main.feels_like,
          humidity: owData.main.humidity, windSpeed: owData.wind.speed,
          visibility: owData.visibility, condition: owData.weather[0].description,
          conditionMain: owData.weather[0].main, farmingSuggestion: owData.farmingSuggestion,
          fetchedAt: new Date() },
        { upsert: true, new: true }
      );
    }
    res.json({ success: true, data: owData });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message || 'Weather fetch failed.' });
  }
});

module.exports = router;

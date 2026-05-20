/**
 * Chatbot Routes – /api/chatbot
 * POST / – Send message, get AI reply
 */
const express = require('express');
const router = express.Router();
const https = require('https');

const ANTHROPIC_KEY = process.env.ANTHROPIC_API_KEY || '';

// Local FAQ fallback
const faq = {
  'wheat': 'Wheat needs NPK 120:60:40 kg/ha. Sow in November, irrigate at CRI (21 DAS), harvest April-May.',
  'rice': 'Rice needs NPK 100:50:50 kg/ha. Transplant June-July, maintain 5 cm water, harvest Oct-Nov.',
  'fertilizer': 'Always do soil testing before applying fertilizers. Use NPK based on crop stage and soil deficiency.',
  'irrigation': 'Irrigate at critical stages: flowering and grain filling are most important. Drip saves 30-50% water.',
  'pest': 'Follow IPM: monitoring, biological control, then chemical as last resort. Use pheromone traps.',
  'soil': 'Test soil every 3 years. Maintain pH 6-7.5. Add organic matter (compost/FYM) annually.',
  'organic': 'Use FYM 10 t/ha, vermicompost 2 t/ha, neem cake, green manure crops like dhaincha or sunhemp.',
  'kharif': 'Kharif crops: Rice, Maize, Cotton, Soybean, Bajra. Sow June-July with monsoon onset.',
  'rabi': 'Rabi crops: Wheat, Mustard, Barley, Peas, Lentil. Sow Oct-Nov, harvest March-April.',
  'drip': 'Drip irrigation saves 30-50% water and increases yield 20-30%. Govt subsidy available up to 90%.',
  'mssp': 'MSP (Minimum Support Price) is set by CACP. Register on PM Kisan portal for MSP benefits.',
  'pmkisan': 'PM-KISAN gives Rs 6000/year to eligible farmers in 3 installments. Register at pmkisan.gov.in',
  'मिट्टी': 'मिट्टी की जांच हर 3 साल में करें। pH 6-7.5 बनाए रखें। प्रतिवर्ष 10 टन FYM डालें।',
  'खाद': 'मिट्टी परीक्षण के आधार पर NPK उर्वरक डालें। नीम कोटेड यूरिया का उपयोग करें।',
  'सिंचाई': 'फसल के संवेदनशील चरणों पर सिंचाई करें। ड्रिप सिंचाई से 30-50% पानी बचता है।',
  'फसल': 'अपनी फसल के बारे में विस्तार से पूछें। मैं उर्वरक, सिंचाई, कीट नियंत्रण की जानकारी दूंगा।'
};

function getLocalReply(msg) {
  const m = msg.toLowerCase();
  for (const [key, val] of Object.entries(faq)) {
    if (m.includes(key)) return val;
  }
  if (m.match(/hello|hi|hey|namaste|नमस्ते/))
    return 'Namaste! I am KisanBot 🌾 Ask me about crops, fertilizers, irrigation, pests, weather, or government schemes!';
  if (m.match(/help|कैसे/))
    return 'I can help with: 🌱 Crop advisory | 💊 Fertilizers | 💧 Irrigation | 🐛 Pest control | 🌦 Weather tips | 📋 Govt schemes. What do you need?';
  return null;
}

function callAnthropicAPI(message, lang) {
  return new Promise((resolve, reject) => {
    const systemPrompt = lang === 'hi'
      ? 'आप KisanBot हैं, एक कृषि विशेषज्ञ। भारतीय किसानों को हिंदी में सरल, व्यावहारिक कृषि सलाह दें। 2-3 वाक्यों में जवाब दें।'
      : 'You are KisanBot, an expert agricultural advisor for Indian farmers. Give practical, actionable farming advice in simple English. Keep replies to 2-3 sentences. Focus on crops, soil, fertilizers, irrigation, pest control, and government schemes.';

    const body = JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 300,
      system: systemPrompt,
      messages: [{ role: 'user', content: message }]
    });

    const options = {
      hostname: 'api.anthropic.com',
      path: '/v1/messages',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': ANTHROPIC_KEY,
        'anthropic-version': '2023-06-01',
        'Content-Length': Buffer.byteLength(body)
      }
    };

    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', c => data += c);
      res.on('end', () => {
        try {
          const parsed = JSON.parse(data);
          const text = parsed.content?.[0]?.text;
          text ? resolve(text) : reject(new Error('Empty response'));
        } catch (e) { reject(e); }
      });
    });
    req.on('error', reject);
    req.write(body);
    req.end();
  });
}

router.post('/', async (req, res) => {
  try {
    const { message, lang = 'en' } = req.body;
    if (!message) return res.status(400).json({ success: false, message: 'Message required.' });

    // Try local FAQ first (fast)
    const local = getLocalReply(message);
    if (local) return res.json({ success: true, reply: local, source: 'faq' });

    // Try Anthropic API
    if (ANTHROPIC_KEY) {
      const reply = await callAnthropicAPI(message, lang);
      return res.json({ success: true, reply, source: 'ai' });
    }

    // Final fallback
    res.json({
      success: true,
      reply: '🌾 I can help with wheat, rice, maize, cotton, potato, and more! Ask about fertilizers, irrigation, pest control, or government schemes. Type a specific crop name to get started.',
      source: 'fallback'
    });
  } catch (err) {
    res.json({
      success: true,
      reply: '🌾 Please ask about specific crops like wheat, rice, or maize. I can help with fertilizers, irrigation, and pest management!',
      source: 'error-fallback'
    });
  }
});

module.exports = router;

/**
 * Advisory Routes – /api/advisory
 */
const express = require('express');
const router = express.Router();
const { optionalAuth } = require('../middleware/authMiddleware');

let AdvisoryReport, Crop;
try { AdvisoryReport = require('../models/AdvisoryReport'); } catch(e){}
try { Crop = require('../models/Crop'); } catch(e){}

const cropDB = {
  wheat: {
    cropName: 'Wheat (गेहूं)',
    fertilizer: { base: 'NPK 120:60:40 kg/ha', stages: [
      { name: 'Basal Dose', tip: 'Apply 60N + 60P + 40K kg/ha at sowing mixed into soil.' },
      { name: 'CRI Stage (21 DAS)', tip: 'Apply 40 kg N/ha at Crown Root Initiation.' },
      { name: 'Jointing (45 DAS)', tip: 'Apply remaining 20 kg N/ha at jointing stage.' },
      { name: 'Zinc', tip: 'Apply ZnSO4 @ 25 kg/ha if soil test shows deficiency.' }
    ]},
    irrigation: [
      { name: 'CRI Stage (20-25 DAS)', tip: 'First and most critical irrigation. Never skip!', isCritical: true },
      { name: 'Tillering (40-45 DAS)', tip: 'Second irrigation for good tiller development.' },
      { name: 'Jointing (65-70 DAS)', tip: 'Third irrigation — most important stage.', isCritical: true },
      { name: 'Flowering (85-90 DAS)', tip: 'Fourth irrigation to support grain formation.' },
      { name: 'Dough Stage (100-105 DAS)', tip: 'Fifth irrigation for grain filling.' }
    ],
    pest: [
      { name: 'Yellow Rust', type: 'warning', tip: 'Spray Propiconazole 25EC @ 0.1% at first sign. Repeat after 15 days.' },
      { name: 'Aphids', type: 'warning', tip: 'Spray Imidacloprid 17.8SL @ 0.5 ml/L if colonies observed.' },
      { name: 'Termites', type: 'danger', tip: 'Treat soil with Chlorpyrifos 20EC @ 2.5L/ha at sowing.' }
    ],
    harvest: { timing: 'April–May (130–135 DAS)', tips: ['Harvest at 12-14% grain moisture','Avoid harvesting during rain','Thresh immediately after cutting','Store in dry pest-free bags'] }
  },
  rice: {
    cropName: 'Rice / Paddy (धान)',
    fertilizer: { base: 'NPK 100:50:50 kg/ha', stages: [
      { name: 'Nursery Bed', tip: 'Apply 20N + 25P + 25K kg/ha in nursery bed.' },
      { name: 'Basal at Transplanting', tip: 'Apply 50% N + full P + K at transplanting.' },
      { name: 'Tillering (25-30 DAT)', tip: 'Apply 25 kg N/ha at active tillering.' },
      { name: 'Panicle Initiation', tip: 'Apply remaining 25 kg N/ha.' }
    ]},
    irrigation: [
      { name: 'Puddling', tip: 'Maintain 5 cm standing water during land prep.' },
      { name: 'After Transplanting', tip: 'Maintain 2-3 cm water for 2 weeks.' },
      { name: 'Flowering', tip: 'Ensure continuous water at heading and flowering.', isCritical: true },
      { name: 'Pre-harvest', tip: 'Withdraw irrigation 10 days before harvest.' }
    ],
    pest: [
      { name: 'Stem Borer', type: 'danger', tip: 'Apply Carbofuran 3G @ 25 kg/ha or Chlorpyrifos 20EC @ 1.5 ml/L.' },
      { name: 'Brown Plant Hopper', type: 'warning', tip: 'Spray Buprofezin 25SC @ 1 ml/L. Drain field before spraying.' },
      { name: 'Blast Disease', type: 'warning', tip: 'Apply Tricyclazole 75WP @ 0.6 g/L at first sign.' }
    ],
    harvest: { timing: 'Oct–Nov (130–150 DAS)', tips: ['Harvest when 80-85% grains turn golden','Drain field 10 days before harvest','Dry grain to 14% moisture before storage'] }
  },
  maize: {
    cropName: 'Maize (मक्का)',
    fertilizer: { base: 'NPK 120:60:60 kg/ha', stages: [
      { name: 'Basal Dose', tip: 'Apply 30N + full P + K kg/ha at sowing.' },
      { name: 'Knee-high (25-30 DAS)', tip: 'Apply 60 kg N/ha at knee-high stage.' },
      { name: 'Tasseling (50-55 DAS)', tip: 'Apply remaining 30 kg N/ha.' }
    ]},
    irrigation: [
      { name: 'After Sowing', tip: 'Light irrigation if dry for uniform germination.' },
      { name: 'Knee-high Stage', tip: 'Important irrigation at 25-30 DAS.' },
      { name: 'Tasseling', tip: 'Critical – water stress causes major yield loss.', isCritical: true },
      { name: 'Grain Filling', tip: 'Regular irrigation every 8-10 days.' }
    ],
    pest: [
      { name: 'Fall Armyworm', type: 'danger', tip: 'Spray Spinetoram 11.7SC @ 0.5 ml/L into whorl.' },
      { name: 'Stem Borer', type: 'warning', tip: 'Apply Carbofuran 3G in whorl at early stage.' },
      { name: 'Downy Mildew', type: 'warning', tip: 'Seed treatment with Metalaxyl 35SD @ 6g/kg.' }
    ],
    harvest: { timing: 'Sep–Oct (90-110 DAS)', tips: ['Harvest when husks turn brown','Dry grain to 12-14% before storage'] }
  },
  cotton: {
    cropName: 'Cotton (कपास)',
    fertilizer: { base: 'NPK 150:60:60 kg/ha', stages: [
      { name: 'Basal', tip: 'Apply full P+K + 30N kg/ha at sowing.' },
      { name: 'Squaring (45-50 DAS)', tip: 'Apply 60 kg N/ha.' },
      { name: 'Boll Dev. (75-80 DAS)', tip: 'Apply 60 kg N/ha.' },
      { name: 'Foliar', tip: 'Spray 2% urea + 0.2% borax at flowering.' }
    ]},
    irrigation: [
      { name: 'Pre-sowing', tip: 'Pre-sowing irrigation for uniform germination.' },
      { name: 'Squaring', tip: 'Irrigation at 35-40 DAS.' },
      { name: 'Flowering', tip: 'No stress during flowering.', isCritical: true },
      { name: 'Boll Dev.', tip: 'Regular irrigation during boll formation.' }
    ],
    pest: [
      { name: 'Pink Bollworm', type: 'danger', tip: 'Pheromone traps + Profenofos 50EC @ 2 ml/L on bolls.' },
      { name: 'Whitefly', type: 'warning', tip: 'Spray Diafenthiuron 50WP @ 1 g/L.' },
      { name: 'Thrips', type: 'warning', tip: 'Apply Spinosad 45SC @ 0.3 ml/L.' }
    ],
    harvest: { timing: 'Oct–Feb (160-180 DAS)', tips: ['Pick only fully opened bolls','Harvest in early morning','Avoid trash mixing with cotton'] }
  },
  potato: {
    cropName: 'Potato (आलू)',
    fertilizer: { base: 'NPK 180:120:120 kg/ha', stages: [
      { name: 'Basal', tip: 'Apply full P+K + 50% N at planting.' },
      { name: 'Earthing Up (30-35 DAS)', tip: 'Apply remaining 50% N.' },
      { name: 'Boron Spray', tip: 'Spray 0.2% borax at tuber initiation.' }
    ]},
    irrigation: [
      { name: 'Planting', tip: 'Moist soil needed at planting.' },
      { name: 'Emergence', tip: 'Irrigation at 10-15 DAS.' },
      { name: 'Tuber Initiation', tip: 'Critical – no stress at 45-55 DAS.', isCritical: true },
      { name: 'Tuber Bulking', tip: 'Irrigate every 8-10 days.' },
      { name: 'Pre-harvest', tip: 'Stop irrigation 2-3 weeks before harvest.' }
    ],
    pest: [
      { name: 'Late Blight', type: 'danger', tip: 'Spray Mancozeb 75WP @ 2.5 g/L preventively.' },
      { name: 'Aphids', type: 'warning', tip: 'Spray Imidacloprid 17.8SL @ 0.5 ml/L.' },
      { name: 'Tuber Moth', type: 'warning', tip: 'Store in cool dark conditions. Use pheromone traps.' }
    ],
    harvest: { timing: 'Feb–Mar (90-120 days from planting)', tips: ['Haulm kill 2 weeks before harvest','Harvest when skin is firm and set','Store at 2-4°C to prevent sprouting'] }
  },
  tomato: {
    cropName: 'Tomato (टमाटर)',
    fertilizer: { base: 'NPK 100:60:60 kg/ha', stages: [
      { name: 'Transplanting', tip: 'Apply 25N + full P + K at transplanting.' },
      { name: 'Vegetative (30 DAT)', tip: 'Apply 35 kg N/ha.' },
      { name: 'Flowering/Fruiting', tip: 'Apply 40 kg N in 2 splits during fruiting.' },
      { name: 'Calcium Spray', tip: 'Spray 0.5% Ca-nitrate at fruit set to prevent BER.' }
    ]},
    irrigation: [
      { name: 'After Transplanting', tip: 'Light irrigation immediately after transplanting.' },
      { name: 'Vegetative', tip: 'Irrigate every 5-7 days.' },
      { name: 'Flowering', tip: 'Uniform moisture — avoid stress.', isCritical: true },
      { name: 'Fruit Dev.', tip: 'Drip irrigation preferred. Alternate wetting/drying increases brix.' }
    ],
    pest: [
      { name: 'Fruit Borer', type: 'danger', tip: 'Spray Chlorantraniliprole 18.5SC @ 0.5 ml/L.' },
      { name: 'Leaf Curl Virus', type: 'danger', tip: 'Control whitefly with Thiamethoxam 25WG. Remove infected plants.' },
      { name: 'Early Blight', type: 'warning', tip: 'Spray Mancozeb 75WP @ 2.5 g/L preventively.' }
    ],
    harvest: { timing: '60-80 days from transplanting', tips: ['Mature green for distant markets','Fully ripe for local/home consumption','Handle gently to avoid bruising','Store at 12-15°C'] }
  },
  onion: {
    cropName: 'Onion (प्याज)',
    fertilizer: { base: 'NPK 100:50:50 kg/ha + 45 kg S/ha', stages: [
      { name: 'Transplanting', tip: 'Apply 50N + full P + K at transplanting.' },
      { name: '1st Dressing (30 DAT)', tip: 'Apply 25 kg N/ha.' },
      { name: '2nd Dressing (60 DAT)', tip: 'Apply 25 kg N/ha. Stop N after bulb initiation.' },
      { name: 'Sulphur', tip: 'Apply 45 kg S/ha for pungency and storage quality.' }
    ]},
    irrigation: [
      { name: 'After Transplanting', tip: 'Light irrigation for establishment.' },
      { name: 'Vegetative', tip: 'Irrigate every 7-10 days.' },
      { name: 'Bulb Formation', tip: 'Regular moisture critical for bulb size.', isCritical: true },
      { name: 'Pre-harvest', tip: 'Stop irrigation 15 days before harvest.' }
    ],
    pest: [
      { name: 'Thrips', type: 'danger', tip: 'Spray Fipronil 5SC @ 1.5 ml/L. Repeat in 10 days.' },
      { name: 'Purple Blotch', type: 'warning', tip: 'Spray Iprodione 50WP @ 1.5 g/L.' },
      { name: 'Stemphylium Blight', type: 'warning', tip: 'Spray Tebuconazole 25.9EC @ 1 ml/L.' }
    ],
    harvest: { timing: '120-150 days from transplanting', tips: ['Harvest when 50-75% tops fall','Cure in shade 15 days','Store at low humidity 65-70%'] }
  },
  sugarcane: {
    cropName: 'Sugarcane (गन्ना)',
    fertilizer: { base: 'NPK 250:85:60 kg/ha', stages: [
      { name: 'Basal', tip: 'Apply full P+K + 30N kg/ha in furrows before planting.' },
      { name: '1st Split (30 DAS)', tip: 'Apply 60 kg N/ha.' },
      { name: '2nd Split (90 DAS)', tip: 'Apply 90 kg N/ha with earthing up.' },
      { name: '3rd Split (150 DAS)', tip: 'Apply remaining 70 kg N/ha.' }
    ]},
    irrigation: [
      { name: 'After Planting', tip: 'Irrigate immediately after planting setts.' },
      { name: 'Formative Phase', tip: 'Irrigate every 7-10 days during tillering.' },
      { name: 'Grand Growth', tip: 'Most critical — irrigate every 10 days.', isCritical: true },
      { name: 'Ripening', tip: 'Reduce irrigation in last 2 months to improve sugar content.' }
    ],
    pest: [
      { name: 'Early Shoot Borer', type: 'danger', tip: 'Apply Carbofuran 3G @ 33 kg/ha in soil.' },
      { name: 'Pyrilla', type: 'warning', tip: 'Release Epiricania melanoleuca parasitoid for biological control.' },
      { name: 'Red Rot', type: 'danger', tip: 'Use disease-free setts treated with Carbendazim 50WP @ 1 g/L.' }
    ],
    harvest: { timing: 'Oct–Mar (10-14 months from planting)', tips: ['Harvest when Brix >18%','Cut close to ground','Crush within 24 hours','Ratoon: trash mulching improves yield'] }
  },
  soybean: {
    cropName: 'Soybean (सोयाबीन)',
    fertilizer: { base: 'NPK 30:60:40 kg/ha', stages: [
      { name: 'Seed Treatment', tip: 'Treat with Rhizobium + PSB biofertilizer before sowing.' },
      { name: 'Basal Dose', tip: 'Apply 30N + 60P + 40K kg/ha at sowing.' },
      { name: 'Foliar Spray', tip: 'Spray 2% DAP at flowering for pod set.' }
    ]},
    irrigation: [
      { name: 'After Sowing', tip: 'Light irrigation if dry. Avoid waterlogging.' },
      { name: 'Flowering', tip: 'Critical — good moisture for pod set.', isCritical: true },
      { name: 'Pod Filling', tip: 'Most critical — stress here drastically reduces yield.', isCritical: true }
    ],
    pest: [
      { name: 'Girdle Beetle', type: 'danger', tip: 'Spray Profenofos 50EC @ 1.5 ml/L.' },
      { name: 'Yellow Mosaic Virus', type: 'danger', tip: 'Control whitefly with Thiamethoxam. Remove infected plants.' },
      { name: 'Pod Borer', type: 'warning', tip: 'Spray Chlorpyrifos 20EC @ 2 ml/L.' }
    ],
    harvest: { timing: 'Sep–Oct (90-110 DAS)', tips: ['Harvest when 95% pods turn brown','Moisture 13-14% at harvest','Avoid shattering losses'] }
  },
  mustard: {
    cropName: 'Mustard (सरसों)',
    fertilizer: { base: 'NPK 80:40:40 kg/ha + 40 kg S/ha', stages: [
      { name: 'Basal', tip: 'Apply full P+K+S + 40N kg/ha at sowing.' },
      { name: 'Top Dressing (25-30 DAS)', tip: 'Apply remaining 40 kg N at first irrigation.' },
      { name: 'Sulphur', tip: '40 kg S/ha is critical for oil quality.' }
    ]},
    irrigation: [
      { name: 'CRI (25-30 DAS)', tip: 'First critical irrigation.', isCritical: true },
      { name: 'Flowering (55-65 DAS)', tip: 'Second critical irrigation.', isCritical: true },
      { name: 'Pod Filling (80-85 DAS)', tip: 'Third irrigation.' }
    ],
    pest: [
      { name: 'Aphid', type: 'warning', tip: 'Spray Oxydemeton-methyl 25EC @ 1 ml/L if >20 aphids/plant.' },
      { name: 'Alternaria Blight', type: 'warning', tip: 'Spray Mancozeb 75WP @ 2.5 g/L.' },
      { name: 'White Rust', type: 'warning', tip: 'Apply Metalaxyl+Mancozeb @ 2 g/L preventively.' }
    ],
    harvest: { timing: 'Feb–Mar (120-130 DAS)', tips: ['Harvest when 75% pods turn yellow-brown','Thresh at 9-10% moisture','Store oil at cool temperature'] }
  }
};

function getSoilTip(soilType, cropName) {
  const tips = {
    alluvial: `${cropName} thrives in alluvial soil. Ensure drainage and add organic matter annually.`,
    black: `Black soil retains moisture well. Use deep ploughing and avoid waterlogging for ${cropName}.`,
    red: `Red soil needs extra NPK. Add green manure and compost to boost fertility for ${cropName}.`,
    laterite: `Laterite soil is acidic — lime @ 2 t/ha before planting ${cropName}. Heavy compost needed.`,
    sandy: `Sandy soil drains fast — increase irrigation frequency and use mulching for ${cropName}.`,
    clay: `Clay soil can waterlog — use ridges/furrows and add organic matter for better structure.`,
    loamy: `Loamy soil is ideal for ${cropName}. Maintain organic matter and balanced fertilization.`
  };
  return tips[soilType] || `Ensure proper soil health management for optimal ${cropName} yield.`;
}

router.post('/', optionalAuth, async (req, res) => {
  try {
    const { crop, soilType, season, location, area = 1 } = req.body;
    if (!crop || !soilType || !season || !location) {
      return res.status(400).json({ success: false, message: 'crop, soilType, season, location required.' });
    }
    const localCrop = cropDB[crop.toLowerCase()];
    const advice = localCrop
      ? { ...localCrop, soil: soilType, season, location, area, source: 'database' }
      : {
          cropName: crop.charAt(0).toUpperCase() + crop.slice(1),
          soil: soilType, season, location, area,
          fertilizer: { base: 'Conduct soil test for precise recommendation.', stages: [
            { name: 'Soil Test', tip: 'Get soil tested at nearest KVK for accurate NPK dosage.' },
            { name: 'Basal', tip: 'Apply balanced NPK based on soil test before sowing.' },
            { name: 'Top Dressing', tip: 'Split N: 50% basal + 25% vegetative + 25% flowering.' }
          ]},
          irrigation: [
            { name: 'Germination', tip: 'Keep soil moist. Avoid waterlogging.' },
            { name: 'Vegetative', tip: 'Water every 7-10 days depending on soil and rain.' },
            { name: 'Flowering', tip: 'Critical stage — ensure adequate moisture.', isCritical: true },
            { name: 'Maturity', tip: 'Reduce irrigation as crop matures.' }
          ],
          pest: [
            { name: 'IPM Approach', type: '', tip: 'Monitor weekly, use biological control first.' },
            { name: 'Prevention', type: '', tip: 'Crop rotation and resistant varieties reduce pest pressure.' },
            { name: 'Chemical Control', type: 'warning', tip: 'Use registered pesticides only when ETL is exceeded.' }
          ],
          harvest: { timing: 'Consult variety-specific guide or local KVK', tips: ['Harvest at correct maturity','Avoid wet conditions','Clean equipment before use','Store cool and dry'] },
          source: 'generic'
        };
    advice.soilTip = getSoilTip(soilType, advice.cropName);

    if (AdvisoryReport) {
      try {
        await AdvisoryReport.create({ user: req.user?._id || null, input: { crop, soilType, season, location, landArea: area }, advice, source: advice.source });
      } catch(e) {}
    }
    res.json({ success: true, ...advice });
  } catch (err) {
    console.error('Advisory error:', err);
    res.status(500).json({ success: false, message: 'Failed to generate advisory.' });
  }
});

router.get('/history', optionalAuth, async (req, res) => {
  try {
    if (!AdvisoryReport || !req.user) return res.json({ success: true, reports: [] });
    const reports = await AdvisoryReport.find({ user: req.user._id }).sort({ createdAt: -1 }).limit(20).select('input advice.cropName createdAt');
    res.json({ success: true, reports });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to fetch history.' });
  }
});

module.exports = router;

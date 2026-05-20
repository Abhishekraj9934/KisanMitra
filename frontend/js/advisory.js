/* =============================================
   KisanMitra – Crop Advisory JS
   Handles: form submission, advice generation, AI integration
   ============================================= */

// ---- Crop Advisory Database (Offline Fallback) ----
const cropDatabase = {
  wheat: {
    name: "Wheat (गेहूं)",
    seasons: { rabi: true },
    fertilizer: {
      base: "NPK 120:60:40 kg/ha recommended",
      stages: [
        { name: "Basal Dose", tip: "Apply 60 kg N + 60 kg P + 40 kg K at sowing time mixed into soil." },
        { name: "1st Top Dressing", tip: "Apply 40 kg N/ha at Crown Root Initiation stage (21 DAS)." },
        { name: "2nd Top Dressing", tip: "Apply remaining 20 kg N/ha at jointing stage (45 DAS)." },
        { name: "Micronutrients", tip: "Apply Zinc Sulphate @ 25 kg/ha if soil test shows deficiency." }
      ]
    },
    irrigation: [
      { name: "Crown Root Initiation", tip: "First irrigation at 20-25 DAS. Critical stage – do not miss." },
      { name: "Tillering Stage", tip: "Second irrigation at 40-45 DAS for good tiller development." },
      { name: "Jointing Stage", tip: "Third irrigation at 65-70 DAS, most important stage." },
      { name: "Flowering Stage", tip: "Fourth irrigation at 85-90 DAS." },
      { name: "Dough Stage", tip: "Fifth irrigation at 100-105 DAS for grain filling." }
    ],
    pest: [
      { name: "Yellow Rust", tip: "Spray Propiconazole 25% EC @ 0.1% at first appearance.", type: "warning" },
      { name: "Aphids", tip: "Spray Imidacloprid 17.8 SL @ 0.5 ml/L water if infestation is heavy.", type: "warning" },
      { name: "Termites", tip: "Apply Chlorpyrifos 20EC @ 2.5L/ha at sowing to prevent damage.", type: "danger" }
    ],
    harvest: {
      timing: "April–May (130–135 days after sowing)",
      tips: [
        "Harvest when grain moisture is 12–14%",
        "Avoid harvesting during rain or heavy dew",
        "Thresh immediately after cutting to reduce losses",
        "Store in clean, dry, pest-free bags"
      ]
    }
  },
  rice: {
    name: "Rice / Paddy (धान)",
    seasons: { kharif: true },
    fertilizer: {
      base: "NPK 100:50:50 kg/ha recommended",
      stages: [
        { name: "Nursery Stage", tip: "Apply 20 kg N + 25 kg P + 25 kg K in nursery bed preparation." },
        { name: "Basal Dose", tip: "Apply 50 kg N + full P + K as basal at transplanting." },
        { name: "Tillering Dose", tip: "Apply 25 kg N at 25-30 DAT (days after transplanting)." },
        { name: "Panicle Initiation", tip: "Apply remaining 25 kg N at panicle initiation stage." }
      ]
    },
    irrigation: [
      { name: "Puddling", tip: "Maintain 5 cm standing water during land preparation." },
      { name: "Transplanting", tip: "Maintain 2–3 cm water for 2 weeks after transplanting." },
      { name: "Active Tillering", tip: "Keep field saturated or 1–2 cm flooded." },
      { name: "Flowering", tip: "Ensure continuous water availability during heading and flowering." },
      { name: "Grain Filling", tip: "Withdraw irrigation 7–10 days before harvest." }
    ],
    pest: [
      { name: "Stem Borer", tip: "Apply Carbofuran 3G @ 25 kg/ha or Chlorpyrifos 20EC @ 1.5ml/L.", type: "danger" },
      { name: "Brown Plant Hopper", tip: "Spray Buprofezin 25SC @ 1ml/L or BPMC 50EC @ 2ml/L.", type: "warning" },
      { name: "Blast Disease", tip: "Apply Tricyclazole 75WP @ 0.6g/L at first sign of infection.", type: "warning" }
    ],
    harvest: {
      timing: "October–November (130–150 days after sowing)",
      tips: [
        "Harvest when 80–85% grains turn golden yellow",
        "Drain field 10 days before harvest",
        "Combine harvester is more efficient for large fields",
        "Dry grain to 14% moisture before storage"
      ]
    }
  },
  maize: {
    name: "Maize (मक्का)",
    seasons: { kharif: true, zaid: true },
    fertilizer: {
      base: "NPK 120:60:60 kg/ha recommended",
      stages: [
        { name: "Basal Dose", tip: "Apply 30 kg N + full 60 kg P + 60 kg K at sowing." },
        { name: "1st Dressing", tip: "Apply 60 kg N at knee-high stage (25–30 DAS)." },
        { name: "2nd Dressing", tip: "Apply remaining 30 kg N at tasseling stage (50–55 DAS)." },
        { name: "Zinc", tip: "Apply Zinc Sulphate 25 kg/ha if deficiency is noted." }
      ]
    },
    irrigation: [
      { name: "Germination", tip: "Light irrigation right after sowing if dry." },
      { name: "Knee-high Stage", tip: "First irrigation at 25–30 DAS is very important." },
      { name: "Tasseling", tip: "Critical stage – ensure adequate moisture." },
      { name: "Grain Filling", tip: "Do not stress the crop during grain filling period." }
    ],
    pest: [
      { name: "Fall Armyworm", tip: "Spray Spinetoram 11.7 SC @ 0.5ml/L on growing whorls.", type: "danger" },
      { name: "Stem Borer", tip: "Apply Carbofuran granules in whorls at early infestation.", type: "warning" },
      { name: "Downy Mildew", tip: "Seed treatment with Metalaxyl 35SD @ 6g/kg seed.", type: "warning" }
    ],
    harvest: {
      timing: "September–October (90–110 days after sowing)",
      tips: [
        "Harvest when husk turns brown and dry",
        "Grain moisture should be 18–20% for early harvest",
        "Dry to 12–14% for safe storage",
        "Remove husks and dry cobs in shade"
      ]
    }
  },
  cotton: {
    name: "Cotton (कपास)",
    seasons: { kharif: true },
    fertilizer: {
      base: "NPK 150:60:60 kg/ha for hybrid cotton",
      stages: [
        { name: "Basal Dose", tip: "Apply full P, K + 30 kg N at sowing." },
        { name: "1st Dressing", tip: "Apply 60 kg N at squaring stage (45–50 DAS)." },
        { name: "2nd Dressing", tip: "Apply 60 kg N at boll development (75–80 DAS)." },
        { name: "Foliar Feed", tip: "Spray 2% urea + 0.2% borax at flowering for better boll set." }
      ]
    },
    irrigation: [
      { name: "Emergence", tip: "Pre-sowing irrigation helps in good germination." },
      { name: "Square Initiation", tip: "Irrigation at 35–40 DAS." },
      { name: "Flowering", tip: "Ensure no stress during flowering (75–80 DAS)." },
      { name: "Boll Development", tip: "Regular irrigation during boll formation stage." }
    ],
    pest: [
      { name: "Pink Bollworm", tip: "Use pheromone traps. Spray Profenofos 50EC @ 2ml/L.", type: "danger" },
      { name: "Whitefly", tip: "Spray Diafenthiuron 50WP @ 1g/L or Buprofezin 25SC.", type: "warning" },
      { name: "Thrips", tip: "Apply Spinosad 45SC @ 0.3ml/L or Dimethoate 30EC @ 1.5ml/L.", type: "warning" }
    ],
    harvest: {
      timing: "October–February (160–180 days after sowing)",
      tips: [
        "Pick bolls only when fully opened",
        "Pick in early morning to avoid dew",
        "Avoid mixing dry leaves with cotton",
        "Grade cotton by staple length and grade"
      ]
    }
  },
  potato: {
    name: "Potato (आलू)",
    seasons: { rabi: true },
    fertilizer: {
      base: "NPK 180:120:120 kg/ha",
      stages: [
        { name: "Basal Dose", tip: "Apply full P + K + 50% N before planting." },
        { name: "Earthing Up", tip: "Apply remaining 50% N at earthing up (30–35 DAS)." },
        { name: "Foliar Boron", tip: "Spray 0.1% Borax at tuber initiation for uniform size." }
      ]
    },
    irrigation: [
      { name: "Planting", tip: "Ensure moist soil at planting time." },
      { name: "Emergence", tip: "Irrigation at 10–15 DAS." },
      { name: "Tuber Initiation", tip: "Critical stage – do not stress (45–55 DAS)." },
      { name: "Tuber Bulking", tip: "Regular irrigation every 8–10 days during bulking." },
      { name: "Maturity", tip: "Stop irrigation 2–3 weeks before harvest to harden skins." }
    ],
    pest: [
      { name: "Late Blight", tip: "Spray Mancozeb 75WP @ 2.5g/L or Metalaxyl-M+Mancozeb preventively.", type: "danger" },
      { name: "Aphids (Virus vectors)", tip: "Spray Imidacloprid 17.8SL @ 0.5ml/L to control aphids.", type: "warning" },
      { name: "Tuber Moth", tip: "Store in cool, dark conditions. Use Pheromone traps in field.", type: "warning" }
    ],
    harvest: {
      timing: "February–March (90–120 days after planting)",
      tips: [
        "Haulm killing 2 weeks before harvest improves skin set",
        "Harvest when tops turn yellow and skin is firm",
        "Avoid harvest in very hot weather",
        "Store at 2–4°C to prevent sprouting"
      ]
    }
  }
};

// Default crop data for ones not in database
const defaultAdvice = {
  fertilizer: {
    stages: [
      { name: "Soil Testing", tip: "Get your soil tested before applying fertilizers for best results." },
      { name: "Basal Application", tip: "Apply balanced NPK based on soil test recommendations before sowing." },
      { name: "Top Dressing", tip: "Apply nitrogen in split doses – 50% at sowing, 25% at vegetative, 25% at flowering." }
    ]
  },
  irrigation: [
    { name: "Germination", tip: "Keep soil moist but not waterlogged during germination." },
    { name: "Vegetative Stage", tip: "Water every 7–10 days depending on rainfall and soil type." },
    { name: "Flowering Stage", tip: "Ensure adequate moisture during flowering – critical for yield." },
    { name: "Maturity", tip: "Reduce irrigation as crop approaches maturity." }
  ],
  pest: [
    { name: "Integrated Pest Management", tip: "Use IPM approach: monitor regularly, use biological control first.", type: "" },
    { name: "General Prevention", tip: "Crop rotation, clean cultivation, and resistant varieties reduce pest pressure.", type: "" },
    { name: "Chemical Control", tip: "Use registered pesticides only when pest threshold is exceeded.", type: "warning" }
  ],
  harvest: {
    timing: "Refer to variety-specific recommendation (typically 90–150 days)",
    tips: [
      "Harvest at correct maturity to maintain quality",
      "Avoid harvesting in wet conditions",
      "Use clean equipment to reduce contamination",
      "Store in cool, dry, ventilated conditions"
    ]
  }
};

// ---- Active tab tracker ----
let activeTab = 'fertilizer';

// ---- Form Submit ----
document.getElementById('advisoryForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const crop = document.getElementById('cropName').value;
  const soil = document.getElementById('soilType').value;
  const season = document.getElementById('season').value;
  const location = document.getElementById('location').value;
  const area = document.getElementById('landArea').value || '1';

  if (!crop || !soil || !season || !location) {
    showToast('Please fill all required fields', 'error');
    return;
  }

  // Show loading state
  const btn = document.getElementById('getAdviceFormBtn');
  btn.querySelector('.btn-text').classList.add('hidden');
  btn.querySelector('.btn-loader').classList.remove('hidden');
  btn.disabled = true;

  // Try to get AI advice from backend, fallback to local
  let adviceData = null;
  try {
    const token = localStorage.getItem('km-token');
    const res = await fetch('/api/advisory', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {})
      },
      body: JSON.stringify({ crop, soil, season, location, area })
    });
    if (res.ok) {
      adviceData = await res.json();
    }
  } catch (err) {
    // Backend not available – use local database
  }

  // Fallback to local data
  if (!adviceData) {
    const dbEntry = cropDatabase[crop];
    if (dbEntry) {
      adviceData = {
        cropName: dbEntry.name,
        soil, season, location, area,
        fertilizer: dbEntry.fertilizer,
        irrigation: dbEntry.irrigation,
        pest: dbEntry.pest,
        harvest: dbEntry.harvest
      };
    } else {
      adviceData = {
        cropName: crop.charAt(0).toUpperCase() + crop.slice(1),
        soil, season, location, area,
        fertilizer: defaultAdvice.fertilizer,
        irrigation: defaultAdvice.irrigation,
        pest: defaultAdvice.pest,
        harvest: defaultAdvice.harvest
      };
    }
  }

  // Restore button
  btn.querySelector('.btn-text').classList.remove('hidden');
  btn.querySelector('.btn-loader').classList.add('hidden');
  btn.disabled = false;

  // Display result
  displayResult(adviceData);

  // Save to history
  saveToHistory(adviceData);
});

function displayResult(data) {
  const resultPanel = document.getElementById('advisoryResult');
  const resultTitle = document.getElementById('resultTitle');

  resultTitle.textContent = `📋 ${data.cropName} Advisory – ${data.location}`;
  resultPanel.classList.remove('hidden');

  // Show fertilizer tab by default
  activeTab = 'fertilizer';
  showTab('fertilizer', data);

  resultPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

  // Store current data for tab switching
  window._currentAdviceData = data;
}

function showTab(tab, data = window._currentAdviceData) {
  activeTab = tab;

  // Update tab buttons
  document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(btn => {
    if (btn.getAttribute('onclick').includes(`'${tab}'`)) btn.classList.add('active');
  });

  const body = document.getElementById('resultBody');
  body.innerHTML = '';

  if (tab === 'fertilizer') {
    const fert = data.fertilizer;
    body.innerHTML = `
      <div style="margin-bottom:16px">
        <div class="advice-item">
          <h4>📊 Overall Requirement</h4>
          <p>${fert.base || 'Follow soil test recommendations for precise dosage.'}</p>
        </div>
      </div>
      ${fert.stages.map(s => `
        <div class="advice-item">
          <h4>💊 ${s.name}</h4>
          <p>${s.tip}</p>
        </div>
      `).join('')}
    `;
  } else if (tab === 'irrigation') {
    body.innerHTML = data.irrigation.map(i => `
      <div class="advice-item">
        <h4>💧 ${i.name}</h4>
        <p>${i.tip}</p>
      </div>
    `).join('');
  } else if (tab === 'pest') {
    body.innerHTML = data.pest.map(p => `
      <div class="advice-item ${p.type || ''}">
        <h4>${p.type === 'danger' ? '🚨' : p.type === 'warning' ? '⚠️' : '🐛'} ${p.name}</h4>
        <p>${p.tip}</p>
      </div>
    `).join('');
  } else if (tab === 'harvest') {
    const h = data.harvest;
    body.innerHTML = `
      <div class="advice-item">
        <h4>📅 Harvest Timing</h4>
        <p>${h.timing}</p>
      </div>
      <div style="margin-top:12px">
        <strong style="font-size:0.9rem;color:var(--green-primary)">✅ Best Practices:</strong>
        ${h.tips.map(tip => `
          <div class="advice-item" style="margin-top:8px">
            <p>• ${tip}</p>
          </div>
        `).join('')}
      </div>
    `;
  }
}

function closeResult() {
  document.getElementById('advisoryResult').classList.add('hidden');
}

function printReport() {
  window.print();
}

function shareReport() {
  if (navigator.share) {
    navigator.share({
      title: 'KisanMitra Crop Advisory',
      text: `Crop advisory for ${window._currentAdviceData?.cropName} – Generated by KisanMitra`,
      url: window.location.href
    });
  } else {
    navigator.clipboard.writeText(window.location.href);
    showToast('📋 Link copied to clipboard!');
  }
}

function saveToHistory(data) {
  try {
    const history = JSON.parse(localStorage.getItem('km-advisory-history') || '[]');
    history.unshift({ ...data, timestamp: new Date().toISOString() });
    localStorage.setItem('km-advisory-history', JSON.stringify(history.slice(0, 10)));
  } catch (e) { /* silent */ }
}

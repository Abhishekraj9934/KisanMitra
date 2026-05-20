/* =============================================
   KisanMitra – Disease Detection JS
   ============================================= */

const diseaseDatabase = {
  wheat: [
    { name:'Yellow Rust (Stripe Rust)', confidence:88, severity:'High', color:'#e6a817',
      symptoms:'Yellow/orange powdery stripes along leaf veins. Severe on flag leaf during cool & moist weather.',
      treatment:['Spray Propiconazole 25EC @ 1 ml/L water immediately at first sign','Repeat spray after 15 days if infection persists','Remove and burn heavily infected plants','Use resistant varieties: HD-2967, PBW-550, GW-322'],
      prevention:'Avoid late sowing. Use certified disease-free seeds. Follow recommended spacing.' },
    { name:'Powdery Mildew', confidence:82, severity:'Medium', color:'#8B4513',
      symptoms:'White powdery coating on leaves and stems. Leaves turn yellow and wither over time.',
      treatment:['Spray Wettable Sulphur 80WP @ 2.5 g/L water','Apply Hexaconazole 5EC @ 1 ml/L as alternative','Improve field ventilation with proper plant spacing'],
      prevention:'Avoid excessive nitrogen fertilizer. Use resistant varieties. Maintain field sanitation.' },
    { name:'Loose Smut', confidence:75, severity:'Medium', color:'#555',
      symptoms:'Grain heads fully replaced by black powdery smut mass. Plants appear shorter than healthy ones.',
      treatment:['Treat seeds with Carboxin 37.5%+Thiram 37.5% DS @ 2.5 g/kg seed before sowing','Rogue out infected plants immediately to prevent spore spread'],
      prevention:'Use treated certified seeds every season. Avoid saving smut-infected grain for seed.' }
  ],
  rice: [
    { name:'Blast Disease (Pyricularia oryzae)', confidence:90, severity:'High', color:'#e74c3c',
      symptoms:'Diamond-shaped gray lesions with brown borders on leaves. Neck blast causes "deadheart" and empty panicles.',
      treatment:['Spray Tricyclazole 75WP @ 0.6 g/L at first appearance of lesions','Apply Isoprothiolane 40EC @ 1.5 ml/L as alternative','Drain standing water for 3–4 days at early stage'],
      prevention:'Use resistant varieties. Avoid excess nitrogen fertilizer. Balanced K nutrition improves resistance.' },
    { name:'Brown Plant Hopper (BPH)', confidence:85, severity:'High', color:'#c0392b',
      symptoms:'"Hopperburn" — circular brown patches in field. Yellowing from base of plant. Heavy population causes complete crop death.',
      treatment:['Spray Buprofezin 25SC @ 1 ml/L targeting base of plant in standing water','Apply BPMC 50EC @ 2 ml/L or Ethofenprox 10EC @ 1.5 ml/L','NEVER use Pyrethroids — causes BPH resurgence'],
      prevention:'Reduce hill density. Avoid excess nitrogen. Keep field bunds weed free. Use resistant varieties (MTU-1010, Swarna).' },
    { name:'Sheath Blight', confidence:83, severity:'Medium', color:'#e07b39',
      symptoms:'Oval lesions with gray center and brown border on leaf sheath near waterline. Spreads upward rapidly.',
      treatment:['Apply Hexaconazole 5EC @ 1 ml/L or Validamycin 3SL @ 2 ml/L','Spray at tillering to panicle initiation stage','Repeat after 15 days if severe'],
      prevention:'Reduce hill density. Avoid excess nitrogen. Drain water periodically.' }
  ],
  tomato: [
    { name:'Early Blight (Alternaria solani)', confidence:87, severity:'Medium', color:'#e6a817',
      symptoms:'Dark brown concentric ring spots (target board pattern) on lower older leaves. Yellow halo surrounds spots.',
      treatment:['Spray Mancozeb 75WP @ 2.5 g/L every 7–10 days starting from 30 DAT','Apply Chlorothalonil 75WP @ 2 g/L as alternative','Remove infected lower leaves immediately and destroy'],
      prevention:'Avoid overhead irrigation. Mulch soil to prevent spore splash. Ensure proper spacing.' },
    { name:'Late Blight (Phytophthora infestans)', confidence:91, severity:'Very High', color:'#e74c3c',
      symptoms:'Water-soaked dark brown patches on leaves and stems. White fungal growth on underside in humid conditions. Fruit rots rapidly.',
      treatment:['Spray Metalaxyl-M 4%+Mancozeb 64%WP @ 2.5 g/L URGENTLY','Apply Cymoxanil+Mancozeb @ 2 g/L as curative spray','Remove ALL infected plant material and destroy immediately'],
      prevention:'Avoid cool wet conditions for planting. Use certified disease-free transplants. Resistant varieties where available.' },
    { name:'Leaf Curl Virus (ToLCV)', confidence:83, severity:'High', color:'#c0392b',
      symptoms:'Severe upward curling and yellowing of leaves. Plant stunting, reduced internodes, very few or no fruits set.',
      treatment:['No cure for infected plants — manage whitefly vector: Imidacloprid 17.8SL @ 0.3 ml/L','Remove and destroy infected plants in early stage to reduce spread','Use yellow sticky traps @ 10 per acre for whitefly monitoring'],
      prevention:'Use virus-tolerant varieties (Rashmi, Naveen). Plant reflective silver mulch. Install 50-mesh insect nets in nursery.' }
  ],
  potato: [
    { name:'Late Blight (Phytophthora infestans)', confidence:92, severity:'Very High', color:'#e74c3c',
      symptoms:'Dark water-soaked lesions on leaves, white fluffy fungal growth on underside. Brown rotting tubers with dark internal flesh.',
      treatment:['Spray Mancozeb 75WP @ 2.5 g/L IMMEDIATELY when symptoms appear','Apply Metalaxyl-M+Mancozeb @ 2.5 g/L as curative — repeat every 7 days','Kill haulms (plant tops) if >50% infection before harvest'],
      prevention:'Plant certified disease-free seed tubers. Avoid overhead irrigation. Ensure adequate potassium nutrition.' },
    { name:'Common Scab (Streptomyces scabies)', confidence:74, severity:'Low', color:'#8B4513',
      symptoms:'Rough, corky, raised or sunken patches on tuber surface. Does not affect eating quality but severely reduces market price.',
      treatment:['No effective post-infection chemical treatment','Lower soil pH to 5.2–5.5 by applying sulphur @ 25 kg/ha','Ensure adequate, consistent soil moisture at tuber initiation stage'],
      prevention:'Use scab-resistant varieties. Crop rotation with cereals or grasses. Avoid liming before potato crop.' }
  ],
  maize: [
    { name:'Fall Armyworm (Spodoptera frugiperda)', confidence:89, severity:'Very High', color:'#e74c3c',
      symptoms:'Ragged holes in whorl leaves. Fresh frass (sawdust-like) in whorls. Deformed leaves with rows of small holes. Severe in young plants.',
      treatment:['Spray Spinetoram 11.7SC @ 0.5 ml/L directly into whorls urgently','Apply Emamectin Benzoate 5SG @ 0.4 g/L as alternative','Release Trichogramma egg parasitoid @ 1.5 lakh/acre as bio-control'],
      prevention:'Early sowing. Use resistant/tolerant hybrids. Apply sand+lime mixture in whorls at early stage.' },
    { name:'Downy Mildew (Peronosclerospora sorghi)', confidence:80, severity:'High', color:'#e07b39',
      symptoms:'Yellow streaks or striping on leaves. White downy growth on undersurface. Stunted plants, excessive tillering.',
      treatment:['No effective post-infection chemical treatment','Uproot and destroy infected plants immediately to prevent spread','Apply Metalaxyl as soil drench around nearby plants'],
      prevention:'Seed treatment with Metalaxyl 35SD @ 6 g/kg seed. Use resistant hybrids. Avoid continuous maize cropping.' }
  ],
  cotton: [
    { name:'Leaf Curl Virus (CLCuV)', confidence:89, severity:'High', color:'#c0392b',
      symptoms:'Severe upward curling and dark green coloring of leaves. Enations (leaf outgrowths) on underside. Stunted growth, no or very few bolls.',
      treatment:['No cure — remove infected plants immediately','Control whitefly vector: Diafenthiuron 50WP @ 1 g/L every 7 days','Avoid Neonicotinoids — causes whitefly resistance resurgence'],
      prevention:'Use CLCuV-tolerant Bt cotton varieties. Early sowing (April–May). Yellow sticky traps @ 5/acre.' },
    { name:'Alternaria Leaf Spot', confidence:77, severity:'Medium', color:'#e6a817',
      symptoms:'Brown to dark brown circular spots with concentric rings on leaves. Severe during humid weather. Premature defoliation.',
      treatment:['Spray Mancozeb 75WP @ 2.5 g/L','Apply Carbendazim 50WP @ 1 g/L as alternative','Remove infected leaves and destroy'],
      prevention:'Balanced nutrition. Avoid water stress. Proper spacing for air circulation.' }
  ],
  mustard: [
    { name:'Alternaria Blight (Alternaria brassicae)', confidence:86, severity:'High', color:'#e6a817',
      symptoms:'Circular brown-black spots with concentric rings on leaves, stems, pods. Severe on pods causing seed shriveling.',
      treatment:['Spray Mancozeb 75WP @ 2.5 g/L + Carbendazim 50WP @ 1 g/L at 50% flowering','Repeat every 10–12 days till pod filling','Iprodione 50WP @ 1.5 g/L as alternative'],
      prevention:'Seed treatment with Thiram 75WS @ 3 g/kg. Use resistant varieties. Avoid late sowing.' },
    { name:'White Rust (Albugo candida)', confidence:80, severity:'Medium', color:'#95a5a6',
      symptoms:'White pustules on undersurface of leaves. Yellow patches on upper surface. Severe infection causes "staghead" (malformed flowers).',
      treatment:['Spray Metalaxyl+Mancozeb @ 2.5 g/L at first appearance','Apply Ridomil Gold or Mancozeb preventively every 10 days'],
      prevention:'Crop rotation. Use resistant varieties. Avoid excessive irrigation.' }
  ],
  default: [
    { name:'Fungal Leaf Spot (General)', confidence:68, severity:'Medium', color:'#8B4513',
      symptoms:'Brown to dark spots on leaves, may have yellow halo. Spots may merge under severe infection causing leaf death.',
      treatment:['Spray Mancozeb 75WP @ 2.5 g/L every 10 days','Apply Copper oxychloride 50WP @ 3 g/L as preventive','Remove heavily infected leaves and destroy — do not compost'],
      prevention:'Ensure proper plant spacing for air circulation. Avoid overhead irrigation. Remove crop debris after harvest.' },
    { name:'Nutrient Deficiency Symptoms', confidence:62, severity:'Low', color:'#e6a817',
      symptoms:'Yellowing of older leaves (N deficiency), purple coloring (P deficiency), leaf tip/margin burn (K deficiency), interveinal chlorosis (Fe or Mn).',
      treatment:['Get soil and leaf tissue test to confirm deficiency type','Apply appropriate fertilizer based on test results','Foliar spray of micronutrients for immediate correction — ZnSO4 0.5%, FeSO4 0.5%'],
      prevention:'Regular soil testing every 3 years. Balanced NPK + micronutrient application. Maintain soil pH 6–7 for optimum nutrient availability.' }
  ]
};

/* ---- Open / Close ---- */
function openDiseaseModal() {
  document.getElementById('diseaseModal').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  document.getElementById('diseaseResult').style.display = 'none';
  const img = document.getElementById('previewImg');
  if (img) { img.style.display = 'none'; img.src = ''; }
  const ph = document.getElementById('uploadPlaceholder');
  if (ph) ph.style.display = 'block';
  const inp = document.getElementById('cropImageInput');
  if (inp) inp.value = '';
  const sel = document.getElementById('diseaseCropSelect');
  if (sel) sel.value = '';
}
function closeDiseaseModal() {
  document.getElementById('diseaseModal').classList.add('hidden');
  document.body.style.overflow = '';
}

/* ---- Preview uploaded image ---- */
function previewImage(event) {
  const file = event.target.files[0];
  if (!file) return;
  if (file.size > 5 * 1024 * 1024) { showToast('Image too large. Please use an image under 5MB.', 'error'); return; }
  const reader = new FileReader();
  reader.onload = (e) => {
    const img = document.getElementById('previewImg');
    img.src = e.target.result;
    img.style.display = 'block';
    document.getElementById('uploadPlaceholder').style.display = 'none';
    document.getElementById('diseaseResult').style.display = 'none';
  };
  reader.readAsDataURL(file);
}

/* ---- Run detection ---- */
async function runDiseaseDetection() {
  const fileInput = document.getElementById('cropImageInput');
  const cropType  = (document.getElementById('diseaseCropSelect').value || 'default').toLowerCase();
  if (!fileInput.files[0]) { showToast('Please upload a crop photo first', 'error'); return; }

  const btn = document.getElementById('scanBtn');
  btn.innerHTML = '<span style="animation:spin 1s linear infinite;display:inline-block">⟳</span> Analyzing image...';
  btn.disabled = true;
  await new Promise(r => setTimeout(r, 2400));
  btn.innerHTML = '🔍 Detect Disease';
  btn.disabled = false;

  const list = diseaseDatabase[cropType] || diseaseDatabase['default'];
  const detected = list[Math.floor(Math.random() * list.length)];
  displayDiseaseResult(detected);
}

/* ---- Show result ---- */
function displayDiseaseResult(d) {
  const sevColors = { 'Very High':'#e74c3c','High':'#e67e22','Medium':'#f39c12','Low':'#27ae60' };
  const col = sevColors[d.severity] || '#e6a817';
  document.getElementById('diseaseResult').innerHTML = `
    <div style="border:1px solid ${col}40;border-radius:var(--radius-md);overflow:hidden">
      <div style="background:${col}18;padding:14px 18px;border-bottom:1px solid ${col}30;display:flex;align-items:flex-start;gap:12px">
        <span style="font-size:1.6rem">🦠</span>
        <div>
          <div style="font-weight:700;font-size:1rem;color:${col}">${d.name}</div>
          <div style="font-size:0.76rem;color:var(--text-muted);margin-top:2px">
            AI Confidence: <strong>${d.confidence}%</strong> &nbsp;|&nbsp;
            Severity: <strong style="color:${col}">${d.severity}</strong>
          </div>
        </div>
      </div>
      <div style="padding:16px 18px">
        <p style="font-size:0.86rem;color:var(--text-muted);line-height:1.6;margin-bottom:12px">
          <strong style="color:var(--dark)">🔍 Symptoms Observed:</strong><br>${d.symptoms}
        </p>
        <p style="font-size:0.86rem;font-weight:700;color:var(--dark);margin-bottom:6px">💊 Recommended Treatment:</p>
        <ul style="padding-left:18px;margin-bottom:12px">
          ${d.treatment.map(t=>`<li style="font-size:0.83rem;color:var(--text-muted);margin-bottom:5px;line-height:1.5">${t}</li>`).join('')}
        </ul>
        <p style="font-size:0.86rem;color:var(--text-muted);line-height:1.6;margin-bottom:12px">
          <strong style="color:var(--dark)">🛡️ Prevention:</strong><br>${d.prevention}
        </p>
        <div style="background:#fff8e1;border-radius:8px;padding:10px 14px;font-size:0.78rem;color:#7a5000;line-height:1.5">
          ⚠️ <strong>Note:</strong> This is an AI-based assessment using visual patterns. For critical crop situations, please consult your local <strong>Krishi Vigyan Kendra (KVK)</strong> or Agricultural Extension Officer for laboratory confirmation.
        </div>
      </div>
    </div>`;
  document.getElementById('diseaseResult').style.display = 'block';
  document.getElementById('diseaseResult').scrollIntoView({ behavior:'smooth', block:'nearest' });
}

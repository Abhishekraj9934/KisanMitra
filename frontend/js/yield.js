/* =============================================
   KisanMitra – Yield Prediction JS
   ============================================= */

const yieldBaseData = {
  wheat:     { base:4.2,  unit:'tons/ha',  min:2.5, max:6.0,  price:2275, soilBonus:{alluvial:0.8,loamy:0.6,black:0.4,clay:0.2,red:-0.3,sandy:-0.6} },
  rice:      { base:5.5,  unit:'tons/ha',  min:3.0, max:8.0,  price:2183, soilBonus:{alluvial:0.9,clay:0.7,loamy:0.5,black:0.2,red:-0.2,sandy:-0.8} },
  maize:     { base:6.5,  unit:'tons/ha',  min:4.0, max:10.0, price:2090, soilBonus:{loamy:0.9,alluvial:0.7,red:0.3,black:0.2,clay:-0.1,sandy:-0.5} },
  cotton:    { base:22,   unit:'qtl/ha',   min:12,  max:35,   price:7521, soilBonus:{black:1.5,alluvial:0.8,loamy:0.6,red:-0.2,clay:-0.3,sandy:-0.8} },
  sugarcane: { base:85,   unit:'tons/ha',  min:55,  max:120,  price:315,  soilBonus:{alluvial:8,loamy:6,black:4,clay:2,red:-4,sandy:-10} },
  potato:    { base:28,   unit:'tons/ha',  min:15,  max:45,   price:1350, soilBonus:{alluvial:4,loamy:5,red:1,black:0,clay:-2,sandy:-4} },
  tomato:    { base:30,   unit:'tons/ha',  min:18,  max:50,   price:1200, soilBonus:{loamy:5,alluvial:4,red:2,black:1,clay:-1,sandy:-3} },
  mustard:   { base:2.0,  unit:'tons/ha',  min:1.0, max:3.5,  price:5650, soilBonus:{alluvial:0.4,loamy:0.3,black:0.1,red:-0.1,clay:-0.2,sandy:-0.4} },
  soybean:   { base:2.5,  unit:'tons/ha',  min:1.2, max:4.0,  price:4892, soilBonus:{black:0.5,loamy:0.4,alluvial:0.3,red:0.0,clay:-0.2,sandy:-0.5} },
  onion:     { base:27,   unit:'tons/ha',  min:15,  max:40,   price:2100, soilBonus:{loamy:4,alluvial:3,red:1,black:0,clay:-2,sandy:-3} }
};

function openYieldModal() {
  document.getElementById('yieldModal').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  document.getElementById('yieldResult').style.display = 'none';
}
function closeYieldModal() {
  document.getElementById('yieldModal').classList.add('hidden');
  document.body.style.overflow = '';
}

async function predictYield(e) {
  e.preventDefault();
  const crop       = document.getElementById('yieldCrop').value;
  const area       = parseFloat(document.getElementById('yieldArea').value);
  const soil       = document.getElementById('yieldSoil').value;
  const irrigation = document.getElementById('yieldIrrigation').value;
  const fertilizer = document.getElementById('yieldFertilizer').value;
  const pest       = document.getElementById('yieldPest').value;

  const btn = e.target.querySelector('button[type=submit]');
  btn.textContent = '⟳ Calculating...';
  btn.disabled = true;
  await new Promise(r => setTimeout(r, 1500));
  btn.textContent = '📊 Predict My Yield';
  btn.disabled = false;

  const cropData = yieldBaseData[crop];
  if (!cropData) { showToast('Please select a crop', 'error'); return; }

  // Base yield per hectare
  let yph = cropData.base;

  // Soil adjustment
  const soilAdj = cropData.soilBonus[soil] || 0;
  yph += soilAdj;

  // Irrigation multiplier
  const irrigMult = { drip:1.22, sprinkler:1.12, flood:1.00, rainfed:0.72 };
  yph *= (irrigMult[irrigation] || 1.0);

  // Fertilizer multiplier
  const fertMult = { recommended:1.00, half:0.78, organic:0.87, none:0.55 };
  yph *= (fertMult[fertilizer] || 1.0);

  // Pest pressure reduction
  const pestLoss = { none:0, low:0.05, moderate:0.18, high:0.35 };
  yph *= (1 - (pestLoss[pest] || 0));

  // Clamp to realistic range
  yph = Math.max(cropData.min, Math.min(cropData.max, yph));

  // Convert area to hectares (1 acre = 0.4047 ha)
  const areaHa = area * 0.4047;
  const totalYield = yph * areaHa;
  const yieldMin   = (cropData.min * areaHa).toFixed(1);
  const yieldMax   = (cropData.max * areaHa).toFixed(1);
  const yieldEst   = totalYield.toFixed(1);

  // Market value
  const marketValue = Math.round(totalYield * cropData.price);

  // Grade
  const pct = (yph - cropData.min) / (cropData.max - cropData.min);
  const grade = pct > 0.75 ? { label:'Excellent 🌟', color:'#27ae60' }
              : pct > 0.50 ? { label:'Good ✅',       color:'#2d9e5f' }
              : pct > 0.30 ? { label:'Average ⚠️',    color:'#e6a817' }
              :               { label:'Below Average ❌', color:'#e74c3c' };

  // Tips
  const tips = [];
  if (irrigation === 'rainfed')           tips.push('💧 Switch to <strong>drip irrigation</strong> — could boost yield by up to 22% and save 40–50% water');
  if (irrigation === 'flood')             tips.push('💧 Upgrade to <strong>sprinkler or drip</strong> irrigation for 12–22% better yield and water efficiency');
  if (fertilizer === 'half')              tips.push('💊 Use <strong>full recommended NPK doses</strong> — could increase yield by 22–28%');
  if (fertilizer === 'none')              tips.push('💊 Start using <strong>recommended NPK fertilizers</strong> — critical for 40–50% yield improvement');
  if (fertilizer === 'organic')           tips.push('💊 Combine <strong>organic + 50% chemical fertilizer</strong> (integrated nutrition) for best results');
  if (pest === 'moderate' || pest === 'high') tips.push('🐛 Control pest pressure with <strong>IPM practices</strong> — reduces yield loss by 15–35%');
  if (soilAdj < 0)                        tips.push('🌱 Your soil type is not ideal for this crop — consider <strong>soil improvement</strong> or switching to a more suitable crop');
  tips.push('🧪 <strong>Soil testing every 3 years</strong> gives precise fertilizer recommendations and can improve yield 15–20%');
  tips.push('🌾 Use <strong>certified high-yielding variety (HYV) seeds</strong> from govt-approved sources for 20–40% higher yield potential');

  const resultDiv = document.getElementById('yieldResult');
  resultDiv.innerHTML = `
    <div style="background:linear-gradient(135deg,var(--green-primary),var(--green-mid));color:white;border-radius:var(--radius-lg);padding:28px;text-align:center;margin-bottom:16px">
      <div style="font-size:0.85rem;color:rgba(255,255,255,0.7);margin-bottom:8px">
        Predicted Total Yield — ${area} acres of ${crop.charAt(0).toUpperCase()+crop.slice(1)}
      </div>
      <div style="font-family:var(--font-display);font-size:3.2rem;font-weight:700;color:#f5c842;line-height:1">
        ${yieldEst}
      </div>
      <div style="font-size:1rem;color:rgba(255,255,255,0.85);margin:4px 0">${cropData.unit} (total harvest)</div>
      <div style="font-size:0.82rem;color:rgba(255,255,255,0.65);margin:4px 0">
        Expected range: ${yieldMin} – ${yieldMax} ${cropData.unit}
      </div>
      <div style="margin-top:8px;display:inline-block;background:rgba(255,255,255,0.15);padding:4px 16px;border-radius:20px;font-size:0.85rem;font-weight:700;color:${grade.color}">
        ${grade.label}
      </div>

      <div style="display:grid;grid-template-columns:1fr 1fr 1fr 1fr;gap:10px;margin-top:20px">
        ${[
          ['Per Hectare', `${yph.toFixed(1)} ${cropData.unit.split('/')[0]}`],
          ['Est. Market Value', `₹${marketValue.toLocaleString('en-IN')}`],
          ['Soil Impact', `${soilAdj >= 0 ? '+' : ''}${soilAdj} ${cropData.unit.split('/')[0]}/ha`],
          ['Irrigation Boost', irrigation==='drip'?'+22%':irrigation==='sprinkler'?'+12%':irrigation==='rainfed'?'-28%':'Baseline']
        ].map(([l,v]) => `
          <div style="background:rgba(255,255,255,0.12);border-radius:10px;padding:12px 8px">
            <div style="font-size:0.72rem;color:rgba(255,255,255,0.6);margin-bottom:4px">${l}</div>
            <div style="font-weight:700;font-size:0.95rem">${v}</div>
          </div>`).join('')}
      </div>
    </div>

    <div style="background:var(--green-pale);border-radius:var(--radius-md);padding:18px 20px">
      <strong style="font-size:0.9rem;color:var(--green-primary)">💡 How to Improve Your Yield:</strong>
      <ul style="margin-top:10px;padding-left:18px">
        ${tips.map(t => `<li style="font-size:0.83rem;color:var(--text-muted);margin-bottom:7px;line-height:1.6">${t}</li>`).join('')}
      </ul>
    </div>`;
  resultDiv.style.display = 'block';
  resultDiv.scrollIntoView({ behavior:'smooth', block:'nearest' });
}

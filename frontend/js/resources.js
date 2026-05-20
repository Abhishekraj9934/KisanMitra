/* =============================================
   KisanMitra – Resources JS
   Soil Guide, Crop Calendar, Market Prices, Govt Schemes
   All govt schemes have real URLs + application buttons
   ============================================= */

function openResourceModal(type) {
  const data = resourceData[type];
  if (!data) return;
  document.getElementById('resourceModalContent').innerHTML = `
    <div class="res-header">
      <div style="font-size:2.2rem">${data.icon}</div>
      <h2>${data.title}</h2>
      <p>${data.subtitle}</p>
    </div>
    <div class="res-body">${data.render()}</div>`;
  document.getElementById('resourceModal').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeResourceModal() {
  document.getElementById('resourceModal').classList.add('hidden');
  document.body.style.overflow = '';
}

function toggleScheme(i) {
  const body = document.getElementById('scheme-' + i);
  const arrow = document.getElementById('arrow-' + i);
  if (!body) return;
  const isOpen = body.style.display !== 'none';
  body.style.display = isOpen ? 'none' : 'block';
  if (arrow) arrow.textContent = isOpen ? '▶' : '▼';
}

function applyScheme(url, name) {
  showToast('🔗 Opening ' + name + ' portal...');
  setTimeout(() => window.open(url, '_blank'), 600);
}

/* ========================
   ALL RESOURCE DATA
======================== */
const resourceData = {

  /* ==================== SOIL GUIDE ==================== */
  soil: {
    icon: '🌱',
    title: 'Complete Soil Guide for Indian Farmers',
    subtitle: "India's 6 major soil types — best crops, pH, regions & improvement tips",
    render: () => {
      const soils = [
        { name:'Alluvial Soil', hindi:'जलोढ़ मिट्टी', color:'#c28b4a',
          regions:'UP, Bihar, Punjab, Haryana, West Bengal, Odisha', ph:'6.5–7.5',
          crops:['Wheat','Rice','Sugarcane','Maize','Potato','Mustard'],
          desc:'Most fertile soil in India. Formed by river deposits. Rich in potash, phosphoric acid and lime. Covers the entire Indo-Gangetic Plain.',
          tips:['Add FYM/compost 10 t/ha annually','Apply Zinc Sulphate 25 kg/ha if deficient','Ensure drainage — avoid waterlogging','Deep ploughing once in 3 years'] },
        { name:'Black Soil', hindi:'काली मिट्टी (Regur)', color:'#2d2d2d',
          regions:'Maharashtra, MP, Gujarat, Karnataka, AP, Telangana', ph:'7.5–8.5',
          crops:['Cotton','Soybean','Sunflower','Jowar','Linseed'],
          desc:'Also called Regur or cotton soil. Expands when wet, cracks when dry. High clay content and excellent moisture retention. Self-ploughing nature.',
          tips:['Deep plough in summer to break clods','Apply gypsum 200–500 kg/ha','Add lime if pH > 8.5','Raised bed cultivation to avoid waterlogging'] },
        { name:'Red Soil', hindi:'लाल मिट्टी', color:'#c0392b',
          regions:'Tamil Nadu, AP, Jharkhand, Odisha, Karnataka', ph:'5.5–7.0',
          crops:['Groundnut','Potato','Maize','Pulses','Millets'],
          desc:'Low in N, P and organic matter. Red color due to iron oxide. Good drainage but poor water retention. Needs regular fertilization.',
          tips:['Apply FYM 15–20 t/ha per season','Use NPK fertilizers liberally','Add lime if pH < 6.0','Green manure crops improve fertility'] },
        { name:'Laterite Soil', hindi:'लेटराइट मिट्टी', color:'#e07b39',
          regions:'Kerala, Karnataka hills, WB hills, Assam, Goa', ph:'5.0–6.0',
          crops:['Tea','Coffee','Rubber','Cashew','Coconut'],
          desc:'Formed by intense leaching in high rainfall. Rich in iron and aluminium. Very poor in lime, N and organic matter. Highly acidic.',
          tips:['Heavy liming 2–3 t/ha before cultivation','Apply organic matter 20–25 t/ha','Use acid-tolerant crops','Contour bunding to control erosion'] },
        { name:'Sandy / Desert Soil', hindi:'बलुई मिट्टी', color:'#e8c84a',
          regions:'Rajasthan, Gujarat (arid), Haryana (borders)', ph:'7.0–8.5',
          crops:['Bajra','Moth Bean','Guar','Sesame','Cumin'],
          desc:'Very low organic matter and water retention. Prone to wind erosion. Good aeration. Found in arid and semi-arid regions.',
          tips:['Add clay and organic matter','Drip irrigation saves 50% water','Mulching reduces evaporation','Plant windbreaks to prevent erosion'] },
        { name:'Loamy Soil', hindi:'दोमट मिट्टी', color:'#7a5230',
          regions:'Most river valleys, Indo-Gangetic plain, Coastal plains', ph:'6.0–7.5',
          crops:['All crops','Vegetables','Fruits','Wheat','Rice'],
          desc:'Best all-round soil for farming. Ideal mix of sand, silt and clay. Excellent water retention and drainage. Naturally nutrient-rich.',
          tips:['Regular compost maintains fertility','Crop rotation prevents nutrient loss','Minimum tillage preserves structure','Balanced NPK gives best results'] }
      ];
      return `
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:20px">
          ${soils.map(s=>`
            <div style="border:1px solid var(--border);border-radius:var(--radius-md);overflow:hidden">
              <div style="height:5px;background:${s.color}"></div>
              <div style="padding:16px">
                <h4 style="font-size:0.95rem;margin-bottom:3px">${s.name} <small style="color:var(--text-muted);font-weight:400">${s.hindi}</small></h4>
                <p style="font-size:0.8rem;color:var(--text-muted);line-height:1.5;margin-bottom:8px">${s.desc}</p>
                <div style="margin-bottom:6px">${s.crops.map(c=>`<span style="display:inline-block;background:var(--green-pale);color:var(--green-primary);padding:2px 7px;border-radius:20px;font-size:0.7rem;font-weight:600;margin:2px">${c}</span>`).join('')}</div>
                <div style="font-size:0.72rem;color:var(--text-muted);margin-bottom:8px">📍 ${s.regions} | pH: ${s.ph}</div>
                <details><summary style="font-size:0.78rem;font-weight:600;color:var(--green-primary);cursor:pointer">▶ Improvement Tips</summary>
                  <ul style="margin-top:6px;padding-left:16px">${s.tips.map(t=>`<li style="font-size:0.77rem;color:var(--text-muted);margin-bottom:4px">${t}</li>`).join('')}</ul>
                </details>
              </div>
            </div>`).join('')}
        </div>
        <div style="background:var(--green-pale);border-radius:var(--radius-md);padding:18px 20px">
          <h4 style="color:var(--green-primary);margin-bottom:10px">🧪 Free Soil Testing — How to Get Your Soil Health Card</h4>
          <ul style="padding-left:18px">${[
            'Test soil every <strong>3 years</strong> for accurate nutrient levels',
            'Visit nearest <strong>KVK (Krishi Vigyan Kendra)</strong> — every district has one',
            'Cost: <strong>₹5–25</strong> at govt labs — often <strong>FREE</strong> under Soil Health Card Scheme',
            'Test for: pH, NPK, Organic Carbon, Zinc, Boron, Sulphur, Iron',
            'Collect from <strong>6–8 spots</strong> per field at 15 cm depth, mix, take 500g sample',
          ].map(t=>`<li style="font-size:0.83rem;color:var(--text-muted);margin-bottom:6px;line-height:1.5">${t}</li>`).join('')}</ul>
          <button onclick="applyScheme('https://soilhealth.dac.gov.in','Soil Health Card')" style="margin-top:12px;background:var(--green-primary);color:white;border:none;padding:9px 20px;border-radius:20px;cursor:pointer;font-size:0.84rem;font-weight:600">
            🌐 Check Your Soil Health Card Online →
          </button>
        </div>`;
    }
  },

  /* ==================== CROP CALENDAR ==================== */
  calendar: {
    icon: '📅',
    title: 'India Crop Calendar 2025–26',
    subtitle: 'Sowing, growing and harvest schedule for 18 major Indian crops',
    render: () => {
      const crops = [
        ['🌾 Wheat','Rabi','Oct–Nov','March–April','120–150 days','Punjab, Haryana, UP, Bihar, MP'],
        ['🌾 Rice / Paddy','Kharif','June–July','Oct–Nov','130–150 days','WB, UP, Punjab, Andhra Pradesh, Bihar'],
        ['🌽 Maize','Kharif','June–July','Sep–Oct','90–110 days','Karnataka, AP, MP, Bihar, UP'],
        ['🌿 Cotton','Kharif','April–June','Oct–Feb','160–180 days','Maharashtra, Gujarat, AP, Punjab'],
        ['🎋 Sugarcane','Annual','Feb–March','Nov–March','10–12 months','UP, Maharashtra, Karnataka, TN'],
        ['🌱 Soybean','Kharif','June–July','Sep–Oct','90–100 days','MP, Maharashtra, Rajasthan'],
        ['🟡 Mustard','Rabi','Oct–Nov','Feb–March','110–140 days','Rajasthan, UP, Haryana, MP'],
        ['🥔 Potato','Rabi','Oct–Nov','Feb–March','90–120 days','UP, West Bengal, Bihar, Punjab'],
        ['🍅 Tomato','Rabi','Oct–Dec','Jan–March','60–80 days','AP, Karnataka, Maharashtra, UP'],
        ['🧅 Onion','Rabi','Oct–Nov','March–May','120–130 days','Maharashtra, MP, Karnataka, UP'],
        ['🥜 Groundnut','Kharif','June–July','Oct–Nov','105–130 days','Gujarat, AP, Tamil Nadu, Karnataka'],
        ['🌿 Moong Dal','Zaid','March–April','May–June','60–75 days','UP, Rajasthan, MP, Bihar'],
        ['🌾 Bajra','Kharif','June–July','Sep–Oct','75–90 days','Rajasthan, UP, Haryana, Gujarat'],
        ['🌾 Chickpea','Rabi','Oct–Nov','Feb–March','90–110 days','MP, Rajasthan, UP, Maharashtra'],
        ['🌻 Sunflower','Rabi','Jan–Feb','April–May','90–100 days','Karnataka, AP, Maharashtra'],
        ['🌿 Green Pea','Rabi','Oct–Nov','Dec–Jan','55–70 days','UP, Punjab, Himachal, Bihar'],
        ['🧅 Garlic','Rabi','Oct–Nov','March–April','150–180 days','MP, Gujarat, Rajasthan, UP'],
        ['🫑 Chilli','Kharif','June–July','Dec–Feb','150–180 days','AP, Karnataka, Maharashtra, UP'],
      ];
      const badge = s => s==='Kharif'?'background:#e3f2fd;color:#1565c0':s==='Rabi'?'background:#fff3e0;color:#e65100':s==='Annual'?'background:#f3e5f5;color:#6a1b9a':'background:#e8f5e9;color:#2e7d32';
      return `
        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:16px">
          ${[['🌧️ Kharif – June to Nov','#e3f2fd','#1565c0'],['🌾 Rabi – Nov to April','#fff3e0','#e65100'],['☀️ Zaid – March to June','#e8f5e9','#2e7d32'],['🔄 Annual','#f3e5f5','#6a1b9a']].map(([l,bg,c])=>`<span style="background:${bg};color:${c};padding:5px 12px;border-radius:20px;font-size:0.78rem;font-weight:700">${l}</span>`).join('')}
        </div>
        <div style="overflow-x:auto">
          <table style="width:100%;border-collapse:collapse;font-size:0.83rem">
            <thead><tr>${['Crop','Season','Sowing','Harvest','Duration','Key States'].map(h=>`<th style="background:var(--green-primary);color:white;padding:10px 12px;text-align:left;font-size:0.77rem">${h}</th>`).join('')}</tr></thead>
            <tbody>${crops.map(r=>`<tr style="border-bottom:1px solid var(--border)">
              <td style="padding:9px 12px"><strong>${r[0]}</strong></td>
              <td style="padding:9px 12px"><span style="padding:3px 9px;border-radius:20px;font-size:0.72rem;font-weight:700;${badge(r[1])}">${r[1]}</span></td>
              <td style="padding:9px 12px;color:var(--text-muted);font-size:0.8rem">${r[2]}</td>
              <td style="padding:9px 12px;color:var(--text-muted);font-size:0.8rem">${r[3]}</td>
              <td style="padding:9px 12px;color:var(--green-primary);font-weight:600;font-size:0.8rem">${r[4]}</td>
              <td style="padding:9px 12px;color:var(--text-muted);font-size:0.76rem">${r[5]}</td>
            </tr>`).join('')}</tbody>
          </table>
        </div>
        <div style="background:#fff8e1;border-left:3px solid var(--gold);padding:12px 16px;border-radius:0 8px 8px 0;margin-top:16px;font-size:0.82rem;color:#6d4c00">
          💡 <strong>Tip:</strong> Sowing dates shift ±2–3 weeks by state/variety. Check with your local KVK for district-specific dates.
        </div>`;
    }
  },

  /* ==================== MARKET PRICES ==================== */
  market: {
    icon: '📈',
    title: 'Crop Market Prices – May 2025',
    subtitle: 'MSP 2024–25 rates and current APMC mandi estimates',
    render: () => {
      const prices = [
        ['🌾 Wheat',2275,2320,'+45','↑','up'],['🌾 Rice (Common)',2183,2050,'-133','↓','down'],
        ['🌽 Maize',2090,2150,'+60','↑','up'],['🌱 Soybean',4892,4750,'-142','↓','down'],
        ['🟡 Mustard',5650,5820,'+170','↑','up'],['🥜 Groundnut',6377,6500,'+123','↑','up'],
        ['🌾 Chickpea',5440,5200,'-240','↓','down'],['🌾 Tur Dal',7000,6800,'-200','↓','down'],
        ['🌿 Moong Dal',8682,8900,'+218','↑','up'],['🌿 Urad Dal',7400,7100,'-300','↓','down'],
        ['🌾 Bajra',2625,2700,'+75','↑','up'],['🌻 Sunflower',7280,7100,'-180','↓','down'],
        ['🌿 Cotton (Long)',7521,7800,'+279','↑','up'],['🌿 Cotton (Med)',7121,7300,'+179','↑','up'],
        ['🍅 Tomato','–',1200,'+200','↑','up'],['🧅 Onion','–',2100,'+300','↑','up'],
        ['🥔 Potato','–',1350,'-150','↓','down'],['🧅 Garlic','–',6500,'+500','↑','up'],
      ];
      return `
        <div style="background:var(--green-pale);border-radius:8px;padding:10px 14px;margin-bottom:14px;font-size:0.82rem;color:var(--green-primary);font-weight:600">
          🟢 Indicative prices | ${new Date().toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'})} | ₹ per Quintal (100 kg)
        </div>
        <div style="overflow-x:auto">
          <table style="width:100%;border-collapse:collapse;font-size:0.84rem">
            <thead><tr>${['Crop','MSP 2024–25','Market Rate','Change','Trend'].map(h=>`<th style="background:var(--dark);color:white;padding:9px 12px;text-align:left;font-size:0.77rem">${h}</th>`).join('')}</tr></thead>
            <tbody>${prices.map(r=>`<tr style="border-bottom:1px solid var(--border)">
              <td style="padding:9px 12px"><strong>${r[0]}</strong></td>
              <td style="padding:9px 12px;color:var(--green-primary);font-weight:600">${typeof r[1]==='number'?'₹'+r[1].toLocaleString('en-IN'):'<span style="color:var(--text-muted)">No MSP</span>'}</td>
              <td style="padding:9px 12px;font-weight:700">₹${r[2].toLocaleString('en-IN')}</td>
              <td style="padding:9px 12px;font-weight:700;color:${r[5]==='up'?'#27ae60':'#e74c3c'}">${r[3]} ${r[4]}</td>
              <td style="padding:9px 12px;font-size:0.8rem">${r[5]==='up'?'<span style="color:#27ae60">Bullish 📈</span>':'<span style="color:#e74c3c">Bearish 📉</span>'}</td>
            </tr>`).join('')}</tbody>
          </table>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px">
          <button onclick="applyScheme('https://agmarknet.gov.in','Agmarknet')" style="background:var(--green-primary);color:white;border:none;padding:9px 18px;border-radius:20px;cursor:pointer;font-size:0.83rem;font-weight:600">🏪 Live Mandi Prices →</button>
          <button onclick="applyScheme('https://enam.gov.in','eNAM')" style="background:white;color:var(--green-primary);border:2px solid var(--green-primary);padding:9px 18px;border-radius:20px;cursor:pointer;font-size:0.83rem;font-weight:600">📊 Sell on eNAM →</button>
          <button onclick="applyScheme('https://farmer.gov.in','Farmer Portal')" style="background:white;color:var(--green-primary);border:2px solid var(--green-primary);padding:9px 18px;border-radius:20px;cursor:pointer;font-size:0.83rem;font-weight:600">🌐 Farmer Portal →</button>
        </div>
        <div style="background:#fff3cd;border-radius:10px;padding:12px 16px;margin-top:14px;font-size:0.81rem;color:#7a5200">
          ⚠️ Prices are indicative estimates. Check <a href="https://agmarknet.gov.in" target="_blank" style="color:var(--green-primary);font-weight:600">agmarknet.gov.in</a> for live local mandi prices.
        </div>`;
    }
  },

  /* ==================== GOVT SCHEMES ==================== */
  govt: {
    icon: '🏛️',
    title: 'Government Schemes for Farmers',
    subtitle: 'Real benefits, eligibility, documents needed & direct application links',
    render: () => {
      const schemes = [
        {
          icon:'💰', name:'PM-KISAN Samman Nidhi', badge:'₹6,000/year', badgeColor:'#27ae60',
          tagline:'Direct Income Support – ₹2,000 every 4 months to your bank account',
          url:'https://pmkisan.gov.in',
          applyUrl:'https://pmkisan.gov.in/RegistrationFormNew.aspx',
          statusUrl:'https://pmkisan.gov.in/BeneficiaryStatus_New.aspx',
          helpline:'155261 / 011-24300606',
          eligibility:[
            'All landholding farmer families with cultivable land',
            'Small & marginal farmers (< 2 hectares) given priority',
            'Excludes: govt employees, income taxpayers, doctors, engineers, lawyers',
          ],
          documents:['Aadhaar Card (mandatory)','Land Records – Khasra / Khatauni / Patta','Bank Account with IFSC (linked to Aadhaar)','Mobile number linked to Aadhaar'],
          steps:[
            'Visit nearest CSC (Common Service Centre) with documents',
            'OR apply online at pmkisan.gov.in → "New Farmer Registration"',
            'Fill form with Aadhaar, land details, bank account',
            'Submit and get registration number — installment starts within 2 months',
          ],
          importantNotes:'Check your installment status at pmkisan.gov.in → "Beneficiary Status". If payment stuck, visit Block Agriculture Officer with Aadhaar and bank passbook.'
        },
        {
          icon:'🌧️', name:'PM Fasal Bima Yojana (PMFBY)', badge:'Up to 100% Claim', badgeColor:'#2980b9',
          tagline:'Crop Insurance – Premium only 1.5–2%. Govt pays the rest',
          url:'https://pmfby.gov.in',
          applyUrl:'https://pmfby.gov.in/farmerRegistration',
          statusUrl:'https://pmfby.gov.in/farmerApplication/index',
          helpline:'14447 (Toll Free)',
          eligibility:[
            'All farmers growing notified crops in notified areas',
            'Loanee farmers: compulsory enrollment via bank',
            'Non-loanee farmers: voluntary enrollment',
          ],
          documents:['Aadhaar Card','Land Records (Khasra/Khatauni)','Bank Account passbook','Sowing certificate from Patwari','Previous crop loss photos (for claims)'],
          steps:[
            'Enroll BEFORE sowing cut-off date (varies by state/season)',
            'Visit nearest bank branch / CSC / PACS office',
            'OR register at pmfby.gov.in → Farmer Registration',
            'For claim: report crop loss within 72 HOURS to insurer or call 14447',
            'Claim amount credited directly to bank account after survey',
          ],
          importantNotes:'⚠️ CRITICAL: Must enroll BEFORE the cut-off date. For Kharif: usually by 31st July. Rabi: usually by 31st Dec. Missing deadline means no coverage for that season.'
        },
        {
          icon:'💧', name:'PM Krishi Sinchayee Yojana (PMKSY)', badge:'90% Subsidy on Drip', badgeColor:'#2980b9',
          tagline:'Get drip/sprinkler irrigation installed at just 10% cost',
          url:'https://pmksy.gov.in',
          applyUrl:'https://pmksy.gov.in/MIS/frmAbout.aspx',
          statusUrl:'https://pmksy.gov.in',
          helpline:'1800-180-1551',
          eligibility:[
            'All farmers with valid land ownership/lease documents',
            '90% subsidy for Small & Marginal farmers (< 2 ha)',
            '80% subsidy for other farmers',
            'Farmers groups / FPOs / Water User Associations also eligible',
          ],
          documents:['Aadhaar Card','Land Records / Lease Agreement','Bank Account passbook','Soil and water test report (recommended)','Quotation from approved vendor'],
          steps:[
            'Contact State Horticulture / Agriculture Department',
            'OR visit your District Collector / Agriculture Office',
            'Register at pmksy.gov.in or state agriculture portal',
            'Get site inspection done by department officer',
            'Select approved vendor from department\'s empanelled list',
            'Subsidy credited after installation verification',
          ],
          importantNotes:'Drip irrigation saves 40–50% water and increases yield by 20–30%. Payback period is usually 2–3 seasons. Apply early — funds are limited each year.'
        },
        {
          icon:'🏦', name:'Kisan Credit Card (KCC)', badge:'4% Interest Rate', badgeColor:'#8e44ad',
          tagline:'Crop loan up to ₹3 lakh at just 4% per year — no collateral needed',
          url:'https://www.nabard.org/content1.aspx?id=572',
          applyUrl:'https://www.sbi.co.in/web/agri-rural/agriculture-banking/crop-loan/kisan-credit-card',
          statusUrl:'https://pmkisan.gov.in/KCC_Farmer.aspx',
          helpline:'1800-180-1111 (NABARD)',
          eligibility:[
            'All farmers, sharecroppers, oral lessees with cultivation records',
            'Self Help Group (SHG) members involved in farming',
            'Allied sector: fishermen, animal husbandry farmers also eligible',
            'Minimum age: 18 years. No upper age limit',
          ],
          documents:['Aadhaar Card + PAN Card','Land Records (Khasra/Khatauni/Patta)','Bank Account (saving/current)','2 Passport size photos','Income proof / last 2 years cultivation record'],
          steps:[
            'Visit any PSU bank: SBI, PNB, Bank of Baroda, Canara Bank',
            'OR visit nearest Primary Agriculture Credit Society (PACS)',
            'Ask for "KCC Application Form" — fill and submit with documents',
            'Bank sanctioned within 7–14 working days',
            'Card issued with ATM facility for easy withdrawal',
            'Repay within 1 year to avail 3% interest subvention (effective rate = 4%)',
          ],
          importantNotes:'Interest rate is 7% but Govt pays 3% subvention so you pay only 4%. For loans up to ₹1.6 lakh — NO collateral required. Keep repaying on time to maintain credit limit.'
        },
        {
          icon:'🌱', name:'Soil Health Card Scheme', badge:'Free Soil Testing', badgeColor:'#27ae60',
          tagline:'Free analysis of your soil — get exact fertilizer recommendations for your field',
          url:'https://soilhealth.dac.gov.in',
          applyUrl:'https://soilhealth.dac.gov.in/GuestUser/SHCSampleRegistration',
          statusUrl:'https://soilhealth.dac.gov.in/PublicReports/SHCPrintReport',
          helpline:'1800-180-1551',
          eligibility:[
            'All farmers across India — completely free of charge',
            'Every farm parcel gets a card with unique ID',
            'Card updated every 2 years',
          ],
          documents:['Aadhaar Card','Land Records (plot/survey number needed)','Mobile number for SMS updates'],
          steps:[
            'Contact your Village Agriculture Extension Officer (AEO)',
            'OR visit nearest Krishi Vigyan Kendra (KVK)',
            'Soil sample collected by officer OR you collect 500g from 6–8 spots',
            'Sample tested at Soil Testing Laboratory (STL)',
            'Card generated in 15–30 days — collected from AEO or downloaded online',
            'Follow fertilizer recommendations on card for next 3 seasons',
          ],
          importantNotes:'Soil Health Card gives crop-wise fertilizer recommendations. Following it typically reduces fertilizer cost by 15–20% and increases yield by 10–15%. Check your existing card at soilhealth.dac.gov.in.'
        },
        {
          icon:'📊', name:'eNAM – Electronic National Agriculture Market', badge:'Online Mandi', badgeColor:'#e67e22',
          tagline:'Sell crops at best price across 1000+ mandis online — no middlemen',
          url:'https://enam.gov.in',
          applyUrl:'https://enam.gov.in/web/registration/farmer-registration',
          statusUrl:'https://enam.gov.in/web/dashboard/landing_Page',
          helpline:'1800-270-0224 (Toll Free)',
          eligibility:[
            'All farmers with land/produce in any state',
            'Must have bank account linked to Aadhaar',
            'Produce must be available at an eNAM-linked APMC mandi',
            'Currently 1000+ mandis in 18 states connected',
          ],
          documents:['Aadhaar Card','Bank Account passbook (IFSC mandatory)','Mobile number','Land Records or produce ownership proof'],
          steps:[
            'Register at enam.gov.in → Farmer Registration',
            'OR visit nearest eNAM-linked APMC mandi office',
            'Fill registration with Aadhaar, bank details, mobile',
            'Bring produce to registered mandi — quality testing done on the spot',
            'Bid starts electronically — best price wins',
            'Payment deposited in bank account within 24–48 hours',
          ],
          importantNotes:'eNAM typically gives 5–15% better prices vs traditional mandis due to competitive online bidding. Commission is capped at 2% vs 5–8% in traditional system. Download the eNAM mobile app for live price tracking.'
        },
        {
          icon:'🏗️', name:'Agriculture Infrastructure Fund (AIF)', badge:'3% Interest Subsidy', badgeColor:'#c0392b',
          tagline:'Build storage, cold chain or processing unit — loan at 3% subsidised rate',
          url:'https://agriinfra.dac.gov.in',
          applyUrl:'https://agriinfra.dac.gov.in/Home/Register',
          statusUrl:'https://agriinfra.dac.gov.in/Home/Login',
          helpline:'1800-180-1551',
          eligibility:[
            'Individual farmers, farmer groups, FPOs, SHGs, Cooperatives',
            'Agri-entrepreneurs, Startups with agri focus',
            'APMCs, National & State Federations',
            'Central/State agency or local bodies',
          ],
          documents:['Aadhaar / PAN Card','Land documents or lease agreement','Project Detailed Report (DPR)','Business plan / quotations','Bank account details','GST Registration (if applicable)'],
          steps:[
            'Register at agriinfra.dac.gov.in → Create Account',
            'Submit detailed project report (DPR) online',
            'Select participating bank (SBI, PNB, NABARD, etc.)',
            'Bank evaluates project — sanction within 30–60 days',
            '3% interest subvention credited directly to loan account annually',
            'CGTMSE credit guarantee covers up to ₹2 crore — no collateral needed',
          ],
          importantNotes:'This scheme runs till 2032–33 with ₹1 lakh crore fund. Interest subvention + credit guarantee makes it very attractive for post-harvest infrastructure. Great opportunity for FPOs and cooperatives.'
        },
        {
          icon:'📱', name:'PM Kisan Mobile App & Kisan Suvidha', badge:'Free App', badgeColor:'#1abc9c',
          tagline:'One app for weather, mandi prices, advisories, experts & govt schemes',
          url:'https://play.google.com/store/apps/details?id=com.nic.project.pmkisan',
          applyUrl:'https://play.google.com/store/apps/details?id=com.kisansuvidha',
          statusUrl:'https://pmkisan.gov.in',
          helpline:'1800-180-1551',
          eligibility:['All farmers with Android/iOS smartphone','No registration required for basic features'],
          documents:['Aadhaar for PM-KISAN status check','Mobile number'],
          steps:[
            'Download "PM Kisan" app from Play Store / App Store',
            'Download "Kisan Suvidha" app for weather, mandi, advisories',
            'Download "mKisan" app or SMS "JOIN" to 51969 for text alerts',
            'Register with Aadhaar to check PM-KISAN payment status',
            'Use "Crop Insurance" section to check PMFBY status',
          ],
          importantNotes:'Kisan Suvidha app provides: weather forecast, mandi prices, agro advisories, plant protection info, dealer locator — all in Hindi and regional languages. Completely free.'
        },
      ];

      return `
        <div style="background:linear-gradient(135deg,#1a6b3c,#2d9e5f);border-radius:var(--radius-md);padding:16px 20px;margin-bottom:20px;color:white">
          <div style="font-size:0.82rem;color:rgba(255,255,255,0.8);margin-bottom:6px">📢 All schemes below are official Government of India programmes. Click any scheme to expand full details and apply directly.</div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:8px">
            <button onclick="applyScheme('https://farmer.gov.in','Farmer Portal')" style="background:rgba(255,255,255,0.15);color:white;border:1px solid rgba(255,255,255,0.4);padding:7px 14px;border-radius:20px;cursor:pointer;font-size:0.8rem;font-weight:600">🌐 farmer.gov.in</button>
            <button onclick="applyScheme('https://agricoop.nic.in','Agriculture Ministry')" style="background:rgba(255,255,255,0.15);color:white;border:1px solid rgba(255,255,255,0.4);padding:7px 14px;border-radius:20px;cursor:pointer;font-size:0.8rem;font-weight:600">🏛️ Agriculture Ministry</button>
            <button onclick="applyScheme('https://mkisan.gov.in','mKisan Portal')" style="background:rgba(255,255,255,0.15);color:white;border:1px solid rgba(255,255,255,0.4);padding:7px 14px;border-radius:20px;cursor:pointer;font-size:0.8rem;font-weight:600">📱 mKisan Portal</button>
          </div>
        </div>

        ${schemes.map((s,i) => `
          <div style="border:1px solid var(--border);border-radius:var(--radius-md);margin-bottom:12px;overflow:hidden;transition:box-shadow 0.2s" onmouseover="this.style.boxShadow='var(--shadow-md)'" onmouseout="this.style.boxShadow='none'">

            <!-- Scheme Header (clickable) -->
            <div onclick="toggleScheme(${i})" style="padding:16px 18px;display:flex;align-items:flex-start;gap:14px;cursor:pointer;background:white;user-select:none">
              <span style="font-size:1.8rem;flex-shrink:0">${s.icon}</span>
              <div style="flex:1">
                <div style="font-weight:700;font-size:0.95rem;color:var(--dark)">${s.name}</div>
                <div style="font-size:0.8rem;color:var(--text-muted);margin-top:2px">${s.tagline}</div>
              </div>
              <div style="display:flex;align-items:center;gap:10px;flex-shrink:0">
                <span style="background:${s.badgeColor}18;color:${s.badgeColor};padding:4px 12px;border-radius:20px;font-size:0.72rem;font-weight:700;border:1px solid ${s.badgeColor}30">${s.badge}</span>
                <span id="arrow-${i}" style="color:var(--text-muted);font-size:0.8rem;transition:transform 0.2s">▶</span>
              </div>
            </div>

            <!-- Scheme Body (hidden by default) -->
            <div id="scheme-${i}" style="display:none;border-top:2px solid ${s.badgeColor}40;background:#fafffe">

              <!-- Quick action buttons -->
              <div style="display:flex;gap:8px;flex-wrap:wrap;padding:14px 18px;background:${s.badgeColor}08;border-bottom:1px solid var(--border)">
                <button onclick="applyScheme('${s.applyUrl}','${s.name}')" style="background:${s.badgeColor};color:white;border:none;padding:9px 18px;border-radius:20px;cursor:pointer;font-size:0.82rem;font-weight:700;display:flex;align-items:center;gap:6px">
                  ✅ Apply Now →
                </button>
                <button onclick="applyScheme('${s.statusUrl}','${s.name} Status')" style="background:white;color:${s.badgeColor};border:2px solid ${s.badgeColor};padding:9px 18px;border-radius:20px;cursor:pointer;font-size:0.82rem;font-weight:600">
                  🔍 Check Status
                </button>
                <button onclick="applyScheme('${s.url}','${s.name} Portal')" style="background:white;color:var(--text-muted);border:1px solid var(--border);padding:9px 18px;border-radius:20px;cursor:pointer;font-size:0.82rem">
                  🌐 Official Website
                </button>
                <a href="tel:${s.helpline.split(' ')[0]}" style="background:white;color:var(--text-muted);border:1px solid var(--border);padding:9px 18px;border-radius:20px;cursor:pointer;font-size:0.82rem;text-decoration:none;display:inline-flex;align-items:center">
                  📞 ${s.helpline}
                </a>
              </div>

              <div style="padding:18px 20px;display:grid;grid-template-columns:1fr 1fr;gap:20px">

                <!-- Eligibility -->
                <div>
                  <h5 style="font-size:0.85rem;font-weight:700;color:var(--dark);margin-bottom:10px;display:flex;align-items:center;gap:6px">
                    <span style="background:${s.badgeColor};color:white;width:22px;height:22px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-size:0.7rem">✓</span>
                    Who Can Apply
                  </h5>
                  <ul style="padding-left:16px;margin:0">
                    ${s.eligibility.map(e=>`<li style="font-size:0.81rem;color:var(--text-muted);margin-bottom:5px;line-height:1.5">${e}</li>`).join('')}
                  </ul>
                </div>

                <!-- Documents -->
                <div>
                  <h5 style="font-size:0.85rem;font-weight:700;color:var(--dark);margin-bottom:10px;display:flex;align-items:center;gap:6px">
                    <span style="background:${s.badgeColor};color:white;width:22px;height:22px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-size:0.7rem">📄</span>
                    Documents Needed
                  </h5>
                  <ul style="padding-left:16px;margin:0">
                    ${s.documents.map(d=>`<li style="font-size:0.81rem;color:var(--text-muted);margin-bottom:5px;line-height:1.5">${d}</li>`).join('')}
                  </ul>
                </div>

              </div>

              <!-- How to Apply Steps -->
              <div style="padding:0 20px 16px">
                <h5 style="font-size:0.85rem;font-weight:700;color:var(--dark);margin-bottom:10px">📋 How to Apply — Step by Step</h5>
                <div style="display:flex;flex-direction:column;gap:6px">
                  ${s.steps.map((step,si)=>`
                    <div style="display:flex;gap:10px;align-items:flex-start">
                      <span style="background:${s.badgeColor};color:white;width:22px;height:22px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-size:0.72rem;font-weight:700;flex-shrink:0;margin-top:1px">${si+1}</span>
                      <span style="font-size:0.82rem;color:var(--text-muted);line-height:1.5">${step}</span>
                    </div>`).join('')}
                </div>
              </div>

              <!-- Important Note -->
              <div style="margin:0 20px 18px;background:#fff8e1;border-left:3px solid var(--gold);border-radius:0 8px 8px 0;padding:10px 14px;font-size:0.8rem;color:#7a5000;line-height:1.6">
                💡 <strong>Important:</strong> ${s.importantNotes}
              </div>

            </div>
          </div>`).join('')}

        <!-- Helpline Grid -->
        <div style="margin-top:8px">
          <h4 style="font-size:0.95rem;font-weight:700;margin-bottom:14px;color:var(--dark)">📞 All Farmer Helplines</h4>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
            ${[
              ['Kisan Call Centre','1800-180-1551','24×7 free farming advice in local language'],
              ['PM-KISAN Helpline','155261','Registration, payment & status queries'],
              ['Crop Insurance PMFBY','14447','Claim registration & policy queries'],
              ['eNAM Helpline','1800-270-0224','Online mandi registration & support'],
              ['NABARD Helpline','1800-180-1111','KCC and rural credit queries'],
              ['PM-Kisan Mobile App','SMS JOIN to 51969','Get advisories on your mobile free'],
            ].map(h=>`
              <a href="tel:${h[1].replace(/\s.*/,'')}" style="background:var(--off-white);border:1px solid var(--border);border-radius:var(--radius-md);padding:14px;text-decoration:none;display:block;transition:all 0.2s" onmouseover="this.style.borderColor='var(--green-mid)'" onmouseout="this.style.borderColor='var(--border)'">
                <div style="font-weight:700;font-size:0.88rem;margin-bottom:4px;color:var(--dark)">${h[0]}</div>
                <div style="font-family:var(--font-display);font-size:1.1rem;color:var(--green-primary);font-weight:700">📞 ${h[1]}</div>
                <div style="font-size:0.73rem;color:var(--text-muted);margin-top:3px">${h[2]}</div>
              </a>`).join('')}
          </div>
        </div>`;
    }
  }
};

/**
 * Database Seeder
 * Run: cd backend && node ../database/seed.js
 */
require('dotenv').config();
const mongoose = require('mongoose');
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/kisanmitra';

const sampleCrops = [
  { name:'wheat',displayName:'Wheat',displayNameHindi:'गेहूं',category:'cereal',seasons:{rabi:true},suitableSoils:['alluvial','loamy','clay'],states:['Punjab','Haryana','UP','Bihar'],fertilizer:{base:'NPK 120:60:40 kg/ha',stages:[{name:'Basal',tip:'60N+60P+40K at sowing.'},{name:'CRI 21 DAS',tip:'40 kg N/ha.'},{name:'Jointing 45 DAS',tip:'20 kg N/ha.'}]},irrigation:[{name:'CRI Stage',tip:'Most critical irrigation at 20-25 DAS.',isCritical:true}],pest:[{name:'Yellow Rust',type:'warning',tip:'Propiconazole 0.1% at first sign.'}],harvest:{timing:'April-May (130-135 DAS)',averageYield:'4-5 t/ha',tips:['Harvest at 12-14% moisture']}},
  { name:'rice',displayName:'Rice',displayNameHindi:'धान',category:'cereal',seasons:{kharif:true},suitableSoils:['alluvial','clay'],states:['WB','UP','Punjab','Bihar'],fertilizer:{base:'NPK 100:50:50 kg/ha',stages:[{name:'Basal',tip:'Full P+K+25% N at transplanting.'},{name:'Tillering 25 DAT',tip:'40 kg N/ha.'}]},irrigation:[{name:'Flowering',tip:'Continuous water during heading.',isCritical:true}],pest:[{name:'Brown Plant Hopper',type:'danger',tip:'Spray Buprofezin 25SC @ 1 ml/L.'}],harvest:{timing:'Oct-Nov (130-150 DAS)',averageYield:'5-6 t/ha',tips:['Harvest when 80-85% grains golden']}},
  { name:'maize',displayName:'Maize',displayNameHindi:'मक्का',category:'cereal',seasons:{kharif:true,zaid:true},suitableSoils:['loamy','alluvial'],states:['Karnataka','AP','MP','Bihar'],fertilizer:{base:'NPK 120:60:60 kg/ha',stages:[{name:'Basal',tip:'30N+60P+60K at sowing.'},{name:'Knee-High',tip:'60 kg N at 25 DAS.'}]},irrigation:[{name:'Tasseling',tip:'Critical – stress reduces yield 25-50%.',isCritical:true}],pest:[{name:'Fall Armyworm',type:'danger',tip:'Spinetoram 11.7 SC @ 0.5 ml/L in whorls.'}],harvest:{timing:'Sep-Oct (90-110 DAS)',averageYield:'6-8 t/ha',tips:['Harvest when husk turns dry']}}
];

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('✅ Connected to MongoDB');
    const Crop = require('../backend/models/Crop');
    await Crop.deleteMany({});
    await Crop.insertMany(sampleCrops);
    console.log(`✅ Seeded ${sampleCrops.length} crops`);
    const User = require('../backend/models/User');
    const exists = await User.findOne({ email: 'admin@kisanmitra.in' });
    if (!exists) {
      await User.create({ name:'Admin KisanMitra', email:'admin@kisanmitra.in', password:'Admin@1234', phone:'9999999999', role:'admin', state:'Bihar', isVerified:true });
      console.log('✅ Admin created: admin@kisanmitra.in / Admin@1234');
    }
    await mongoose.disconnect();
    console.log('🌱 Seeding complete!');
  } catch(err) {
    console.error('❌ Seed error:', err.message);
    process.exit(1);
  }
}
seed();

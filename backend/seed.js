require('dotenv').config();
const mongoose = require('mongoose');
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/kisanmitra';

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('✅ Connected to MongoDB');

    const Crop = require('./models/Crop');
    const User = require('./models/User');

    await Crop.deleteMany({});
    await Crop.insertMany([
      {
        name:'wheat', displayName:'Wheat', displayNameHindi:'गेहूं',
        category:'cereal', seasons:{rabi:true},
        suitableSoils:['alluvial','loamy'],
        states:['Punjab','Haryana','UP','Bihar'],
        fertilizer:{
          base:'NPK 120:60:40 kg/ha',
          stages:[
            {name:'Basal at Sowing', tip:'Apply 60N+60P+40K mixed into soil at sowing.'},
            {name:'CRI Stage 21 DAS', tip:'Apply 40 kg N/ha as first top dressing.'},
            {name:'Jointing 45 DAS',  tip:'Apply remaining 20 kg N/ha.'}
          ]
        },
        irrigation:[
          {name:'CRI Stage', tip:'Most critical — do not miss at 20-25 DAS.', isCritical:true},
          {name:'Tillering',  tip:'Second irrigation at 40-45 DAS.'},
          {name:'Jointing',   tip:'Third irrigation at 65-70 DAS.', isCritical:true},
          {name:'Flowering',  tip:'Fourth irrigation at 85-90 DAS.'},
          {name:'Dough Stage',tip:'Fifth irrigation at 100-105 DAS.'}
        ],
        pest:[
          {name:'Yellow Rust',  type:'warning', tip:'Spray Propiconazole 25EC @ 1ml/L at first sign.'},
          {name:'Aphids',       type:'warning', tip:'Spray Imidacloprid 17.8SL @ 0.5ml/L.'},
          {name:'Termites',     type:'danger',  tip:'Apply Chlorpyrifos 20EC @ 4L/ha at sowing.'}
        ],
        harvest:{
          timing:'April-May (130-135 days)',
          averageYield:'4-5 t/ha',
          tips:['Harvest at 12-14% grain moisture','Thresh immediately','Store in dry bags']
        }
      },
      {
        name:'rice', displayName:'Rice', displayNameHindi:'धान',
        category:'cereal', seasons:{kharif:true},
        suitableSoils:['alluvial','clay'],
        states:['WB','UP','Punjab','Bihar','Odisha'],
        fertilizer:{
          base:'NPK 100:50:50 kg/ha',
          stages:[
            {name:'Basal',             tip:'Full P + K + 25% N at transplanting.'},
            {name:'Tillering 25 DAT',  tip:'Apply 40 kg N/ha.'},
            {name:'Panicle Initiation',tip:'Apply remaining 35 kg N/ha.'}
          ]
        },
        irrigation:[
          {name:'Transplanting', tip:'Maintain 2-3 cm water for 2 weeks.'},
          {name:'Tillering',     tip:'Keep field saturated or 1-2 cm flooded.'},
          {name:'Flowering',     tip:'Continuous water during heading.', isCritical:true},
          {name:'Grain Filling', tip:'Alternate wetting and drying saves water.'}
        ],
        pest:[
          {name:'Stem Borer',        type:'danger',  tip:'Carbofuran 3G @ 25 kg/ha in standing water.'},
          {name:'Brown Plant Hopper',type:'danger',  tip:'Spray Buprofezin 25SC @ 1ml/L.'},
          {name:'Blast Disease',     type:'warning', tip:'Tricyclazole 75WP @ 0.6g/L at first lesion.'}
        ],
        harvest:{
          timing:'October-November (130-150 days)',
          averageYield:'5-6 t/ha',
          tips:['Harvest when 80-85% grains golden','Drain field 10 days before','Dry to 14% moisture']
        }
      },
      {
        name:'maize', displayName:'Maize', displayNameHindi:'मक्का',
        category:'cereal', seasons:{kharif:true, zaid:true},
        suitableSoils:['loamy','alluvial'],
        states:['Karnataka','AP','MP','Bihar','UP'],
        fertilizer:{
          base:'NPK 120:60:60 kg/ha',
          stages:[
            {name:'Basal',          tip:'30N+60P+60K at sowing.'},
            {name:'Knee-High 25 DAS',tip:'Apply 60 kg N/ha.'},
            {name:'Tasseling 55 DAS',tip:'Apply remaining 30 kg N.'}
          ]
        },
        irrigation:[
          {name:'Germination',   tip:'Light irrigation after sowing if dry.'},
          {name:'Knee-High',     tip:'First major irrigation at 25-30 DAS.'},
          {name:'Tasseling',     tip:'Critical — stress reduces yield 25-50%.', isCritical:true},
          {name:'Grain Filling', tip:'Maintain moisture during kernel development.'}
        ],
        pest:[
          {name:'Fall Armyworm', type:'danger',  tip:'Spinetoram 11.7SC @ 0.5ml/L into whorls.'},
          {name:'Stem Borer',    type:'warning', tip:'Carbofuran granules in whorls at 20-25 DAS.'},
          {name:'Downy Mildew',  type:'warning', tip:'Seed treatment with Metalaxyl 35SD @ 6g/kg.'}
        ],
        harvest:{
          timing:'September-October (90-110 days)',
          averageYield:'6-8 t/ha',
          tips:['Harvest when husk turns dry','Dry to 12-14% moisture','Grade for better market price']
        }
      },
      {
        name:'potato', displayName:'Potato', displayNameHindi:'आलू',
        category:'vegetable', seasons:{rabi:true},
        suitableSoils:['alluvial','loamy'],
        states:['UP','WB','Bihar','Punjab'],
        fertilizer:{
          base:'NPK 180:120:120 kg/ha',
          stages:[
            {name:'Basal',        tip:'Full P + K + 50% N before planting.'},
            {name:'Earthing Up',  tip:'Apply remaining 50% N at 30-35 DAS.'},
            {name:'Boron Spray',  tip:'Spray Borax 0.1% at tuber initiation.'}
          ]
        },
        irrigation:[
          {name:'Planting',         tip:'Ensure moist soil at planting.'},
          {name:'Tuber Initiation', tip:'Most critical — even soil moisture.', isCritical:true},
          {name:'Bulking',          tip:'Regular irrigation every 8-10 days.'},
          {name:'Maturity',         tip:'Stop 2-3 weeks before harvest.'}
        ],
        pest:[
          {name:'Late Blight',  type:'danger',  tip:'Mancozeb 75WP @ 2.5g/L preventively.'},
          {name:'Aphids',       type:'warning', tip:'Imidacloprid 17.8SL @ 0.5ml/L.'},
          {name:'Tuber Moth',   type:'warning', tip:'Store in cool dark conditions.'}
        ],
        harvest:{
          timing:'February-March (90-120 days)',
          averageYield:'25-35 t/ha',
          tips:['Kill haulms 10-14 days before harvest','Harvest when skin is firm','Store at 2-4C']
        }
      },
      {
        name:'tomato', displayName:'Tomato', displayNameHindi:'टमाटर',
        category:'vegetable', seasons:{rabi:true},
        suitableSoils:['loamy','alluvial'],
        states:['AP','Karnataka','Maharashtra','UP'],
        fertilizer:{
          base:'NPK 150:75:50 kg/ha',
          stages:[
            {name:'Transplanting', tip:'50% N + full P + 50% K as basal.'},
            {name:'Flowering',     tip:'25% N + 25% K at first flower.'},
            {name:'Fruit Setting', tip:'Remaining 25% N + 25% K.'}
          ]
        },
        irrigation:[
          {name:'Post-transplant', tip:'Daily irrigation for first 5-7 days.'},
          {name:'Vegetative',      tip:'Drip @ 4-5 L/plant/day recommended.'},
          {name:'Flowering',       tip:'Critical — maintain even soil moisture.', isCritical:true},
          {name:'Fruit Development',tip:'Even watering prevents blossom-end rot.'}
        ],
        pest:[
          {name:'Leaf Curl Virus', type:'danger',  tip:'Control whitefly with Imidacloprid 0.3ml/L.'},
          {name:'Early Blight',    type:'warning', tip:'Mancozeb 75WP @ 2.5g/L every 7-10 days.'},
          {name:'Fruit Borer',     type:'danger',  tip:'Spinosad 45SC @ 0.3ml/L spray.'}
        ],
        harvest:{
          timing:'60-80 days after transplanting',
          averageYield:'25-40 t/ha',
          tips:['Harvest at mature green for markets','Handle carefully to avoid bruising','Store at 12-15C']
        }
      }
    ]);
    console.log('✅ Seeded 5 crops successfully');

    const exists = await User.findOne({ email: 'admin@kisanmitra.in' });
    if (!exists) {
      await User.create({
        name: 'Admin KisanMitra',
        email: 'admin@kisanmitra.in',
        password: 'Admin@1234',
        phone: '9999999999',
        role: 'admin',
        state: 'Bihar',
        isVerified: true
      });
      console.log('✅ Admin created:');
      console.log('   Email:    admin@kisanmitra.in');
      console.log('   Password: Admin@1234');
    } else {
      console.log('✅ Admin already exists');
    }

    await mongoose.disconnect();
    console.log('');
    console.log('🌱 Seeding complete! Database is ready.');
    console.log('');
    console.log('Open: http://localhost:5000');
    console.log('Login: admin@kisanmitra.in / Admin@1234');

  } catch (err) {
    console.error('❌ Error:', err.message);
  }
}

seed();
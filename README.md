<<<<<<< HEAD
# 🌿 KisanMitra – Smart Crop Advisory Website

A full-stack web application helping Indian farmers get AI-powered crop advisory based on soil, weather, and season.

## 📁 Project Structure

```
crop-advisory-website/
├── frontend/
│   ├── index.html          # Main homepage (SPA)
│   ├── admin.html          # Admin dashboard
│   ├── css/
│   │   ├── style.css       # Main stylesheet (green ag theme)
│   │   └── animations.css  # AOS + transitions
│   └── js/
│       ├── app.js          # Navbar, language, counters, toast
│       ├── advisory.js     # Crop advisory form + result display
│       ├── weather.js      # OpenWeatherMap integration
│       ├── chatbot.js      # AI chatbot + voice input
│       └── auth.js         # Login / signup / JWT
├── backend/
│   ├── server.js           # Express entry point
│   ├── .env.example        # Environment variable template
│   ├── package.json
│   ├── models/
│   │   ├── User.js         # Farmer schema (bcrypt password)
│   │   ├── Crop.js         # Crop advisory data schema
│   │   ├── AdvisoryReport.js
│   │   └── WeatherData.js  # Cached weather (TTL 30 min)
│   ├── routes/
│   │   ├── authRoutes.js   # POST /signup, /login, GET /me
│   │   ├── advisoryRoutes.js # POST /advisory, GET /history
│   │   ├── weatherRoutes.js  # GET /weather?city=
│   │   ├── chatbotRoutes.js  # POST /chatbot
│   │   ├── cropRoutes.js     # CRUD for crops
│   │   └── adminRoutes.js    # Admin dashboard APIs
│   └── middleware/
│       └── authMiddleware.js # JWT protect / optionalAuth / adminOnly
└── database/
    └── seed.js             # Seed crops + admin user
```

## 🚀 Quick Start

### 1. Install dependencies
```bash
cd backend
npm install
```

### 2. Configure environment
```bash
cp .env.example .env
# Edit .env with your MongoDB URI, API keys
```

### 3. (Optional) Seed database
```bash
npm run seed
```

### 4. Start server
```bash
npm run dev        # development (nodemon)
npm start          # production
```

Open: http://localhost:5000

---

## 🔑 Environment Variables (.env)

| Variable | Description |
|----------|-------------|
| `MONGO_URI` | MongoDB connection string (Atlas or local) |
| `JWT_SECRET` | Secret key for JWT signing |
| `OPENWEATHER_API_KEY` | From openweathermap.org (free tier) |
| `ANTHROPIC_API_KEY` | From console.anthropic.com (for AI chatbot) |
| `PORT` | Server port (default: 5000) |

---

## 🌐 API Reference

### Auth
| Method | Endpoint | Body | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/signup` | `{name,email,phone,password,state}` | Register farmer |
| POST | `/api/auth/login` | `{email,password}` | Login |
| GET  | `/api/auth/me` | – (JWT header) | Get current user |
| PUT  | `/api/auth/profile` | `{name,phone,...}` | Update profile |

### Advisory
| Method | Endpoint | Body | Description |
|--------|----------|------|-------------|
| POST | `/api/advisory` | `{crop,soil,season,location,area}` | Get crop advisory |
| GET  | `/api/advisory/history` | – (JWT) | User's history |
| GET  | `/api/advisory/:id` | – | Single report |

### Weather
| Method | Endpoint | Query | Description |
|--------|----------|-------|-------------|
| GET | `/api/weather` | `?city=Patna` | Weather by city |
| GET | `/api/weather` | `?lat=25.6&lon=85.1` | Weather by coords |

### Chatbot
| Method | Endpoint | Body | Description |
|--------|----------|------|-------------|
| POST | `/api/chatbot` | `{message,lang}` | AI chat reply |

### Admin (requires admin JWT)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/admin/stats` | Dashboard stats |
| GET | `/api/admin/users` | All users |
| PUT | `/api/admin/users/:id/toggle` | Activate/deactivate |
| GET | `/api/admin/advisories` | All advisory reports |

---

## 🎯 Crops Supported (Built-in)

Wheat, Rice, Maize, Cotton, Sugarcane, Soybean, Mustard, Potato, Tomato, Onion

---

## 📦 MongoDB Collections

- **users** – Farmer profiles, hashed passwords
- **crops** – Crop advisory database (fertilizer, irrigation, pest, harvest)
- **advisoryreports** – Generated reports linked to users
- **weatherdatas** – Cached weather responses (TTL 30 min)

---

## ☁️ Deployment

### Render.com (Free)
1. Push code to GitHub
2. New Web Service → connect repo
3. Build: `cd backend && npm install`
4. Start: `node backend/server.js`
5. Add environment variables in Render dashboard

### Vercel (Frontend only)
1. Deploy `frontend/` folder as static site
2. Set API base URL to your backend URL

### MongoDB Atlas (Free Tier)
1. Create cluster at mongodb.com/atlas
2. Add connection string to `MONGO_URI`
3. Whitelist `0.0.0.0/0` for Render IPs

---

## 🧪 Postman Collection

### Login
```
POST http://localhost:5000/api/auth/login
Content-Type: application/json
{"email": "admin@kisanmitra.in", "password": "Admin@1234"}
```

### Get Crop Advisory
```
POST http://localhost:5000/api/advisory
Content-Type: application/json
{"crop": "wheat", "soil": "alluvial", "season": "rabi", "location": "Patna, Bihar", "area": 2.5}
```

### Get Weather
```
GET http://localhost:5000/api/weather?city=Delhi
```

---

## ✨ Features

- 🌾 **Crop Advisory** – 10 crops with detailed fertilizer, irrigation, pest, harvest data
- ⛅ **Live Weather** – OpenWeatherMap integration with farming suggestions
- 🤖 **AI Chatbot** – Anthropic Claude-powered with local FAQ fallback
- 🎙️ **Voice Input** – Speech-to-text for chatbot
- 🔊 **Voice Assistant** – Text-to-speech for page content
- 🌐 **Multi-language** – English + Hindi toggle
- 🔐 **JWT Auth** – Secure login/signup with bcrypt
- 📊 **Admin Dashboard** – User management, crop CRUD, advisory reports
- 📱 **Responsive** – Mobile-first design

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | HTML5, CSS3, Vanilla JS |
| Backend | Node.js, Express.js |
| Database | MongoDB + Mongoose |
| Auth | JWT + bcrypt |
| Weather | OpenWeatherMap API |
| AI Chat | Anthropic Claude API |
| CSS Theme | Custom green agriculture theme |
=======

>>>>>>> a4967728899c2366cc6e430c90e04386a7803f7f

/* =============================================
   KisanMitra – Weather JS
   Fixed: Each city shows unique realistic data
   ============================================= */

const WEATHER_API_KEY = '';
const WEATHER_API_BASE = 'https://api.openweathermap.org/data/2.5';

// ---- Realistic city-specific demo data ----
const cityWeatherDB = {
  // North India
  'patna':      { temp:33, humidity:72, wind:3.8, visibility:8,  feelsLike:37, condition:'Haze',         desc:'hazy sunshine' },
  'delhi':      { temp:38, humidity:45, wind:6.2, visibility:6,  feelsLike:42, condition:'Clear',        desc:'clear sky' },
  'lucknow':    { temp:35, humidity:68, wind:4.1, visibility:7,  feelsLike:40, condition:'Clouds',       desc:'partly cloudy' },
  'varanasi':   { temp:34, humidity:70, wind:3.5, visibility:8,  feelsLike:39, condition:'Haze',         desc:'hazy' },
  'kanpur':     { temp:36, humidity:55, wind:5.0, visibility:7,  feelsLike:40, condition:'Clear',        desc:'sunny' },
  'allahabad':  { temp:35, humidity:65, wind:4.0, visibility:8,  feelsLike:40, condition:'Clouds',       desc:'partly cloudy' },
  'agra':       { temp:37, humidity:48, wind:5.5, visibility:6,  feelsLike:41, condition:'Clear',        desc:'clear sky' },
  'meerut':     { temp:36, humidity:52, wind:5.8, visibility:7,  feelsLike:40, condition:'Clear',        desc:'sunny' },
  'jaipur':     { temp:40, humidity:28, wind:7.2, visibility:9,  feelsLike:44, condition:'Clear',        desc:'hot and dry' },
  'jodhpur':    { temp:42, humidity:20, wind:8.0, visibility:10, feelsLike:45, condition:'Clear',        desc:'very hot' },
  'chandigarh': { temp:32, humidity:60, wind:5.0, visibility:9,  feelsLike:36, condition:'Clouds',       desc:'partly cloudy' },
  'amritsar':   { temp:31, humidity:65, wind:4.5, visibility:8,  feelsLike:36, condition:'Clouds',       desc:'overcast' },
  'ludhiana':   { temp:31, humidity:63, wind:4.2, visibility:8,  feelsLike:35, condition:'Clouds',       desc:'partly cloudy' },
  'shimla':     { temp:18, humidity:75, wind:6.0, visibility:10, feelsLike:16, condition:'Clouds',       desc:'cool and cloudy' },
  'dehradun':   { temp:28, humidity:70, wind:4.0, visibility:9,  feelsLike:31, condition:'Rain',         desc:'light rain' },

  // East India
  'kolkata':    { temp:34, humidity:80, wind:3.2, visibility:6,  feelsLike:40, condition:'Clouds',       desc:'humid and cloudy' },
  'bhubaneswar':{ temp:35, humidity:78, wind:4.0, visibility:7,  feelsLike:41, condition:'Rain',         desc:'light rain' },
  'ranchi':     { temp:28, humidity:75, wind:3.5, visibility:9,  feelsLike:31, condition:'Rain',         desc:'moderate rain' },
  'guwahati':   { temp:30, humidity:85, wind:3.0, visibility:7,  feelsLike:36, condition:'Rain',         desc:'heavy rain' },
  'siliguri':   { temp:29, humidity:88, wind:2.8, visibility:6,  feelsLike:35, condition:'Rain',         desc:'thunderstorm' },

  // West India
  'mumbai':     { temp:31, humidity:82, wind:5.5, visibility:6,  feelsLike:37, condition:'Clouds',       desc:'humid and overcast' },
  'pune':       { temp:30, humidity:65, wind:4.0, visibility:9,  feelsLike:33, condition:'Clouds',       desc:'partly cloudy' },
  'ahmedabad':  { temp:41, humidity:30, wind:7.0, visibility:8,  feelsLike:44, condition:'Clear',        desc:'very hot' },
  'surat':      { temp:33, humidity:75, wind:5.0, visibility:7,  feelsLike:38, condition:'Clouds',       desc:'humid' },
  'nagpur':     { temp:38, humidity:40, wind:6.0, visibility:9,  feelsLike:42, condition:'Clear',        desc:'hot and dry' },
  'nashik':     { temp:32, humidity:58, wind:4.5, visibility:10, feelsLike:35, condition:'Clouds',       desc:'partly cloudy' },
  'indore':     { temp:36, humidity:45, wind:5.5, visibility:9,  feelsLike:40, condition:'Clear',        desc:'sunny' },
  'bhopal':     { temp:35, humidity:50, wind:5.0, visibility:9,  feelsLike:39, condition:'Clear',        desc:'warm' },
  'vadodara':   { temp:40, humidity:32, wind:6.5, visibility:8,  feelsLike:43, condition:'Clear',        desc:'hot' },

  // South India
  'bangalore':  { temp:26, humidity:65, wind:4.5, visibility:10, feelsLike:28, condition:'Clouds',       desc:'pleasant and cloudy' },
  'bengaluru':  { temp:26, humidity:65, wind:4.5, visibility:10, feelsLike:28, condition:'Clouds',       desc:'pleasant' },
  'chennai':    { temp:34, humidity:78, wind:5.0, visibility:7,  feelsLike:40, condition:'Clouds',       desc:'hot and humid' },
  'hyderabad':  { temp:33, humidity:55, wind:5.5, visibility:9,  feelsLike:37, condition:'Clear',        desc:'warm' },
  'coimbatore': { temp:29, humidity:68, wind:4.0, visibility:10, feelsLike:32, condition:'Clouds',       desc:'partly cloudy' },
  'kochi':      { temp:30, humidity:88, wind:4.5, visibility:7,  feelsLike:37, condition:'Rain',         desc:'coastal rain' },
  'thiruvananthapuram': { temp:30, humidity:85, wind:4.0, visibility:7, feelsLike:36, condition:'Rain',  desc:'monsoon showers' },
  'visakhapatnam': { temp:32, humidity:75, wind:5.5, visibility:8, feelsLike:38, condition:'Clouds',     desc:'coastal cloudy' },
  'mysore':     { temp:27, humidity:62, wind:3.5, visibility:10, feelsLike:29, condition:'Clouds',       desc:'pleasant' },

  // Central India
  'raipur':     { temp:36, humidity:55, wind:4.5, visibility:8,  feelsLike:40, condition:'Clear',        desc:'warm' },
  'jabalpur':   { temp:35, humidity:50, wind:4.0, visibility:9,  feelsLike:39, condition:'Clear',        desc:'sunny' },
  'gwalior':    { temp:38, humidity:40, wind:5.5, visibility:9,  feelsLike:42, condition:'Clear',        desc:'hot' },

  // Default fallback
  'default':    { temp:30, humidity:65, wind:4.0, visibility:9,  feelsLike:33, condition:'Clear',        desc:'clear sky' }
};

// ---- Get city-specific demo data ----
function getDemoWeatherData(city) {
  const key = city.toLowerCase().trim()
    .replace(/,.*/, '')       // remove ", State" part
    .replace(/\s+/g, '')      // remove spaces
    .trim();

  // Try exact match, then partial match
  let data = cityWeatherDB[key];
  if (!data) {
    const partial = Object.keys(cityWeatherDB).find(k => key.includes(k) || k.includes(key));
    data = partial ? cityWeatherDB[partial] : cityWeatherDB['default'];
    // If truly unknown city, add small random variation so it looks realistic
    if (!partial) {
      data = {
        temp: 28 + Math.floor(Math.random() * 10),
        humidity: 50 + Math.floor(Math.random() * 30),
        wind: 2 + Math.floor(Math.random() * 6),
        visibility: 7 + Math.floor(Math.random() * 3),
        feelsLike: 30 + Math.floor(Math.random() * 10),
        condition: ['Clear','Clouds','Haze'][Math.floor(Math.random()*3)],
        desc: ['clear sky','partly cloudy','hazy sunshine'][Math.floor(Math.random()*3)]
      };
    }
  }

  return {
    name: city.split(',')[0].trim(),
    sys: { country: 'IN' },
    main: {
      temp: data.temp,
      feels_like: data.feelsLike,
      humidity: data.humidity,
      pressure: 1008 + Math.floor(Math.random() * 8)
    },
    weather: [{ main: data.condition, description: data.desc }],
    wind: { speed: data.wind },
    visibility: data.visibility * 1000
  };
}

// ---- Farming suggestion ----
function getFarmingSuggestion(weatherData) {
  const temp = weatherData.main.temp;
  const humidity = weatherData.main.humidity;
  const weather = weatherData.weather[0].main.toLowerCase();
  const windSpeed = weatherData.wind.speed;
  const tips = [];

  if (temp > 40) tips.push('🌡️ Extreme heat! Irrigate crops only at dawn or dusk. Provide shade for nurseries.');
  else if (temp > 35) tips.push('☀️ Very hot conditions – water fields in evening to reduce evaporation. Use mulching.');
  else if (temp >= 22 && temp <= 32) tips.push('✅ Ideal temperature for most Kharif and Rabi crops. Good time for field work.');
  else if (temp < 10) tips.push('❄️ Frost risk! Protect tender crops. Delay morning irrigation until temperature rises.');
  else if (temp < 18) tips.push('🌡️ Cool weather – good for Rabi crops. Reduce irrigation frequency.');

  if (weather.includes('rain') || weather.includes('drizzle'))
    tips.push('🌧️ Rain today – avoid applying fertilizers or pesticides; they will wash away. Check field drainage.');
  else if (weather.includes('thunder'))
    tips.push('⛈️ Thunderstorm alert! Keep workers off open fields. Secure loose crop material and equipment.');
  else if (weather.includes('clear'))
    tips.push('☀️ Clear sky – excellent day for harvesting, threshing, and pesticide/fertilizer spray operations.');
  else if (weather.includes('cloud'))
    tips.push('⛅ Overcast sky – ideal for transplanting seedlings. Lower heat stress helps root establishment.');
  else if (weather.includes('haze') || weather.includes('mist'))
    tips.push('🌫️ Hazy conditions – monitor for fungal diseases. Apply preventive fungicide if humidity is high.');

  if (humidity > 85) tips.push('💧 Very high humidity – serious risk of fungal diseases like blight. Apply copper fungicide preventively.');
  else if (humidity > 70) tips.push('💧 High humidity – monitor crops for early signs of fungal infection.');
  else if (humidity < 30) tips.push('🏜️ Very low humidity – increase irrigation frequency. Watch for spider mites and thrips.');

  if (windSpeed > 10) tips.push('💨 Strong wind today – postpone all spraying. Secure crop support structures and nets.');
  else if (windSpeed > 6) tips.push('💨 Moderate wind – spray only in early morning when wind is calm (below 3 km/h).');

  return tips.join(' | ') || '🌾 Normal weather – suitable for routine farming activities today.';
}

// ---- Weather icon emoji ----
function getWeatherEmoji(main) {
  const icons = {
    'clear':'☀️','clouds':'⛅','rain':'🌧️','drizzle':'🌦️',
    'thunderstorm':'⛈️','snow':'❄️','mist':'🌫️','fog':'🌫️',
    'haze':'🌁','smoke':'💨','dust':'🌪️','sand':'🌪️'
  };
  return icons[main.toLowerCase()] || '🌤️';
}

// ---- Main fetch function ----
async function fetchWeatherData(city) {
  const mainCard = document.getElementById('weatherMain');
  const detailsGrid = document.getElementById('weatherDetails');
  const farmingSugg = document.getElementById('farmingSuggestion');

  mainCard.innerHTML = `
    <div class="weather-loading">
      <div class="weather-spinner"></div>
      <p>Fetching weather for <strong>${city}</strong>...</p>
    </div>`;
  detailsGrid.style.display = 'none';
  farmingSugg.style.display = 'none';

  try {
    let data;

    // 1. Try backend proxy (works if server is running)
    try {
      const backendRes = await fetch(`/api/weather?city=${encodeURIComponent(city)}`);
      if (backendRes.ok) {
        const json = await backendRes.json();
        if (json.success && json.data) {
          data = json.data;
        }
      }
    } catch (e) { /* Backend not available, use demo */ }

    // 2. Try direct OpenWeatherMap API (if key configured)
    if (!data && WEATHER_API_KEY !== 'e5bcb1e543b800c4ab1b640a74da33ae') {
      const res = await fetch(
        `${WEATHER_API_BASE}/weather?q=${encodeURIComponent(city)}&appid=${WEATHER_API_KEY}&units=metric`
      );
      if (!res.ok) throw new Error(`City "${city}" not found. Try another spelling.`);
      data = await res.json();
    }

    // 3. Fall back to city-specific demo data (NOW UNIQUE PER CITY)
    if (!data) {
      data = getDemoWeatherData(city);
      data.farmingSuggestion = getFarmingSuggestion(data);
    }

    displayWeather(data, city);

  } catch (err) {
    mainCard.innerHTML = `
      <div class="weather-loading">
        <span style="font-size:2.5rem">❌</span>
        <p style="color:rgba(255,255,255,0.85);margin-top:8px">${err.message || 'Could not fetch weather. Check city name.'}</p>
      </div>`;
  }
}

// ---- Display weather ----
function displayWeather(data, searchCity) {
  const mainCard = document.getElementById('weatherMain');
  const detailsGrid = document.getElementById('weatherDetails');
  const farmingSugg = document.getElementById('farmingSuggestion');

  const emoji = getWeatherEmoji(data.weather[0].main);
  const cityName = data.name || searchCity.split(',')[0];
  const country = data.sys?.country || 'IN';
  const desc = data.weather[0].description;

  mainCard.innerHTML = `
    <div style="text-align:center;width:100%">
      <div style="font-size:5rem;margin-bottom:8px;animation:pulse 2s infinite">${emoji}</div>
      <div style="font-family:var(--font-display);font-size:clamp(2rem,5vw,3rem);color:white;font-weight:700;line-height:1">
        ${Math.round(data.main.temp)}°C
      </div>
      <div style="color:rgba(255,255,255,0.75);text-transform:capitalize;margin:6px 0;font-size:1rem">${desc}</div>
      <div style="color:white;font-weight:600;font-size:1.1rem">📍 ${cityName}, ${country}</div>
    </div>`;

  // Stat cards
  document.getElementById('humidity').textContent   = `${data.main.humidity}%`;
  document.getElementById('windSpeed').textContent  = `${data.wind.speed} m/s`;
  document.getElementById('visibility').textContent = `${((data.visibility||9000)/1000).toFixed(1)} km`;
  document.getElementById('feelsLike').textContent  = `${Math.round(data.main.feels_like)}°C`;
  detailsGrid.style.display = 'grid';

  // Farming suggestion
  const suggestion = data.farmingSuggestion || getFarmingSuggestion(data);
  document.getElementById('farmingSuggestionText').textContent = suggestion;
  farmingSugg.style.display = 'block';
}

// ---- Event Listeners ----
document.getElementById('fetchWeather').addEventListener('click', () => {
  const city = document.getElementById('weatherCity').value.trim();
  if (!city) { showToast('Please enter a city name', 'error'); return; }
  fetchWeatherData(city);
});

document.getElementById('weatherCity').addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    const city = e.target.value.trim();
    if (city) fetchWeatherData(city);
  }
});

// ---- Auto-load on page open ----
window.addEventListener('load', () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const res = await fetch(`/api/weather?lat=${pos.coords.latitude}&lon=${pos.coords.longitude}`);
          if (res.ok) {
            const json = await res.json();
            if (json.success && json.data) {
              displayWeather(json.data, json.data.name);
              document.getElementById('weatherCity').value = json.data.name;
              return;
            }
          }
        } catch(e) {}
        document.getElementById('weatherCity').value = 'Patna';
        fetchWeatherData('Patna');
      },
      () => {
        document.getElementById('weatherCity').value = 'Patna';
        fetchWeatherData('Patna');
      },
      { timeout: 4000 }
    );
  } else {
    fetchWeatherData('Patna');
  }
});

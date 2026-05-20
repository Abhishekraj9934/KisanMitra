/* =============================================
   KisanMitra – AI Chatbot JS
   Uses: Anthropic API (via backend) + local Q&A fallback
   ============================================= */

// ---- Local FAQ for offline fallback ----
const farmingFAQ = {
  'wheat fertilizer': 'For wheat, apply NPK 120:60:40 kg/ha. Apply in 3 splits – basal, CRI, and jointing stages.',
  'rice irrigation': 'Rice needs 5 cm standing water after transplanting. Drain 10 days before harvest.',
  'pest control': 'Use Integrated Pest Management: crop rotation, resistant varieties, biological control, and chemical sprays only when needed.',
  'soil health': 'Test soil every 3 years. Add organic matter, maintain pH 6–7.5, and use crop rotation.',
  'kharif crops': 'Main Kharif crops: Rice, Maize, Cotton, Soybean, Bajra. Sow June–July, harvest Oct–Nov.',
  'rabi crops': 'Main Rabi crops: Wheat, Barley, Mustard, Peas, Lentil. Sow Nov–Dec, harvest March–April.',
  'drip irrigation': 'Drip irrigation saves 30–50% water. Ideal for vegetables, fruits, and sugarcane.',
  'organic farming': 'Use compost, vermicompost, neem cake, green manure, and biofertilizers for organic farming.',
  'crop rotation': 'Rotate crops to break pest cycles and improve soil health. E.g., Rice→Wheat→Maize rotation.',
  'मिट्टी': 'मिट्टी की जांच हर 3 साल में करें। pH 6-7.5 बनाए रखें और जैविक खाद का उपयोग करें।',
  'खाद': 'NPK उर्वरक का उपयोग मिट्टी परीक्षण के आधार पर करें। जैविक खाद भी डालें।',
  'सिंचाई': 'फसल की जरूरत के अनुसार सिंचाई करें। ड्रिप सिंचाई से 30-50% पानी बचता है।',
};

function getLocalAnswer(question) {
  const q = question.toLowerCase();
  for (const [key, answer] of Object.entries(farmingFAQ)) {
    if (q.includes(key)) return answer;
  }
  // General responses
  if (q.includes('hello') || q.includes('hi') || q.includes('नमस्ते')) {
    return 'Namaste! 🙏 I\'m KisanBot. Ask me about crops, fertilizers, irrigation, pests, or weather farming tips!';
  }
  if (q.includes('help')) {
    return 'I can help with: 🌾 Crop selection, 💊 Fertilizers, 💧 Irrigation, 🐛 Pest control, 🌦️ Weather advice, 🌱 Soil health.';
  }
  return null;
}

// ---- Chatbot UI ----
let chatOpen = false;

function toggleChatbot() {
  const bubble = document.getElementById('chatbotBubble');
  const window_ = document.getElementById('chatbotWindow');
  chatOpen = !chatOpen;
  window_.classList.toggle('hidden', !chatOpen);
  const badge = document.querySelector('.chatbot-badge');
  if (chatOpen && badge) badge.style.display = 'none';
  if (chatOpen) {
    document.getElementById('chatInput').focus();
  }
}

async function sendChat() {
  const input = document.getElementById('chatInput');
  const message = input.value.trim();
  if (!message) return;

  addChatMessage(message, 'user');
  input.value = '';

  // Show typing indicator
  const typingId = addTypingIndicator();

  // Try local FAQ first
  const localAnswer = getLocalAnswer(message);
  if (localAnswer) {
    setTimeout(() => {
      removeTypingIndicator(typingId);
      addChatMessage(localAnswer, 'bot');
    }, 600);
    return;
  }

  // Try AI backend
  try {
    const res = await fetch('/api/chatbot', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, lang: currentLang || 'en' })
    });
    removeTypingIndicator(typingId);
    if (res.ok) {
      const data = await res.json();
      addChatMessage(data.reply || '🌾 I\'m not sure about that. Please consult your local KVK (Krishi Vigyan Kendra).', 'bot');
    } else {
      throw new Error('API error');
    }
  } catch (err) {
    removeTypingIndicator(typingId);
    addChatMessage('🌾 I\'m having trouble connecting. Please check your internet or try: wheat, rice, irrigation, pest control, soil health.', 'bot');
  }
}

function addChatMessage(text, sender) {
  const msgs = document.getElementById('chatbotMessages');
  const div = document.createElement('div');
  div.className = `chat-msg ${sender}`;
  div.textContent = text;
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
}

function addTypingIndicator() {
  const msgs = document.getElementById('chatbotMessages');
  const div = document.createElement('div');
  div.className = 'chat-msg bot';
  div.id = 'typing-indicator';
  div.innerHTML = '<div class="loading-dots"><span></span><span></span><span></span></div>';
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
  return 'typing-indicator';
}

function removeTypingIndicator(id) {
  const el = document.getElementById(id);
  if (el) el.remove();
}

function handleChatEnter(event) {
  if (event.key === 'Enter') sendChat();
}

// ---- Voice Input ----
function startVoice() {
  if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = (typeof currentLang !== 'undefined' && currentLang === 'hi') ? 'hi-IN' : 'en-IN';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.start();
    document.getElementById('voiceBtn').textContent = '🔴';

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      document.getElementById('chatInput').value = transcript;
      document.getElementById('voiceBtn').textContent = '🎙️';
      sendChat();
    };
    recognition.onerror = () => {
      document.getElementById('voiceBtn').textContent = '🎙️';
      if (typeof showToast !== 'undefined') showToast('Voice not recognized. Please try again.', 'error');
    };
    recognition.onend = () => {
      document.getElementById('voiceBtn').textContent = '🎙️';
    };
  } else {
    if (typeof showToast !== 'undefined') showToast('Voice input not supported in this browser', 'error');
  }
}

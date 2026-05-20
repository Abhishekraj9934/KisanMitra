/* =============================================
   KisanMitra – Main App JS
   Handles: Navbar, Language, AOS, Counters, Toast
   ============================================= */

// ---- Language State ----
let currentLang = localStorage.getItem('km-lang') || 'en';

// ---- DOM Ready ----
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initAOS();
  initCounters();
  initLanguage();
  initContactForm();
  initScrollActive();
  setInterval(updateClock, 1000);
});

/* ========================
   NAVBAR
======================== */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  // Scroll behaviour
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Hamburger toggle
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  // Close nav on link click (mobile)
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });

  // Auth buttons
  document.getElementById('loginBtn').addEventListener('click', () => openModal('login'));
  document.getElementById('signupBtn').addEventListener('click', () => openModal('signup'));
  document.getElementById('getAdviceBtn').addEventListener('click', () => {
    document.getElementById('advisory').scrollIntoView({ behavior: 'smooth' });
  });

  // Watch Demo button
  document.getElementById('learnMoreBtn').addEventListener('click', () => {
    openDemoModal();
  });
}

// Update active nav link on scroll
function initScrollActive() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const top = section.offsetTop - 100;
      if (window.scrollY >= top) current = section.getAttribute('id');
    });
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}

/* ========================
   LANGUAGE TOGGLE
======================== */
function initLanguage() {
  applyLanguage(currentLang);
  document.getElementById('langToggle').addEventListener('click', () => {
    currentLang = currentLang === 'en' ? 'hi' : 'en';
    localStorage.setItem('km-lang', currentLang);
    document.getElementById('langToggle').textContent = currentLang === 'en' ? '🌐 हिं' : '🌐 EN';
    applyLanguage(currentLang);
  });
}

function applyLanguage(lang) {
  document.querySelectorAll(`[data-${lang}]`).forEach(el => {
    const text = el.getAttribute(`data-${lang}`);
    if (text) el.textContent = text;
  });
  // Update placeholder for weather input
  const weatherInput = document.getElementById('weatherCity');
  if (weatherInput) {
    weatherInput.placeholder = lang === 'hi' ? 'शहर का नाम दर्ज करें...' : 'Enter city name...';
  }
  const chatInput = document.getElementById('chatInput');
  if (chatInput) {
    chatInput.placeholder = lang === 'hi' ? 'कृषि प्रश्न पूछें...' : 'Ask a farming question...';
  }
}

/* ========================
   AOS – Animate on Scroll
======================== */
function initAOS() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('aos-visible');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('[data-aos]').forEach(el => observer.observe(el));
}

/* ========================
   COUNTERS (Hero stats)
======================== */
function initCounters() {
  const counters = document.querySelectorAll('.stat-num');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
}

function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-target'));
  const duration = 1800;
  const step = target / (duration / 16);
  let current = 0;

  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      el.textContent = target.toLocaleString();
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(current).toLocaleString();
    }
  }, 16);
}

/* ========================
   CONTACT FORM
======================== */
function initContactForm() {
  const form = document.getElementById('contactForm');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('✅ Message sent! We\'ll reply within 24 hours.');
    form.reset();
  });
}

/* ========================
   TOAST NOTIFICATIONS
======================== */
function showToast(msg, type = 'success') {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.className = `toast ${type === 'error' ? 'error' : ''}`;
  setTimeout(() => toast.classList.add('hidden'), 3500);
}

/* ========================
   MODAL
======================== */
function openModal(tab = 'login') {
  document.getElementById('authModal').classList.remove('hidden');
  switchTab(tab);
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('authModal').classList.add('hidden');
  document.body.style.overflow = '';
}

function switchTab(tab) {
  document.getElementById('loginForm').classList.toggle('hidden', tab !== 'login');
  document.getElementById('signupForm').classList.toggle('hidden', tab !== 'signup');
  document.getElementById('loginTab').classList.toggle('active', tab === 'login');
  document.getElementById('signupTab').classList.toggle('active', tab === 'signup');
}

// Close modal on overlay click
document.getElementById('authModal').addEventListener('click', (e) => {
  if (e.target === document.getElementById('authModal')) closeModal();
});

/* ========================
   VOICE ASSISTANCE
======================== */
function speakPage() {
  if ('speechSynthesis' in window) {
    const heroTitle = document.querySelector('.hero-title').innerText;
    const heroDesc = document.querySelector('.hero-desc').innerText;
    const text = `${heroTitle}. ${heroDesc}. Welcome to KisanMitra. Your smart farming advisor.`;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = currentLang === 'hi' ? 'hi-IN' : 'en-IN';
    utterance.rate = 0.9;
    utterance.pitch = 1;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
    showToast('🔊 Voice assistance started');
  } else {
    showToast('Voice not supported in this browser', 'error');
  }
}

/* ========================
   UTILITY FUNCTIONS
======================== */
function updateClock() {
  // Can be used in dashboard
}

// Close chatbot/modal on Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeModal();
    const chatWindow = document.getElementById('chatbotWindow');
    if (!chatWindow.classList.contains('hidden')) toggleChatbot();
  }
});

/* ========================
   DEMO MODAL
======================== */
let currentDemoStep = 0;
const TOTAL_DEMO_STEPS = 4;

function openDemoModal() {
  currentDemoStep = 0;
  document.getElementById('demoModal').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  updateDemoStep();
  startDemoAutoPlay();
}

function closeDemoModal() {
  document.getElementById('demoModal').classList.add('hidden');
  document.body.style.overflow = '';
  clearInterval(window._demoTimer);
}

function demoNav(direction) {
  clearInterval(window._demoTimer);
  currentDemoStep = Math.max(0, Math.min(TOTAL_DEMO_STEPS - 1, currentDemoStep + direction));
  updateDemoStep();
}

function goToDemo(index) {
  clearInterval(window._demoTimer);
  currentDemoStep = index;
  updateDemoStep();
}

function updateDemoStep() {
  document.querySelectorAll('.demo-step').forEach((el, i) => {
    el.classList.toggle('active', i === currentDemoStep);
  });
  document.querySelectorAll('.demo-dot-nav').forEach((dot, i) => {
    dot.classList.toggle('active', i === currentDemoStep);
  });
  const prevBtn = document.getElementById('demoPrev');
  const nextBtn = document.getElementById('demoNext');
  if (prevBtn) prevBtn.disabled = currentDemoStep === 0;
  if (nextBtn) {
    if (currentDemoStep === TOTAL_DEMO_STEPS - 1) {
      nextBtn.textContent = '🌱 Try Now';
      nextBtn.onclick = () => {
        closeDemoModal();
        document.getElementById('advisory').scrollIntoView({ behavior: 'smooth' });
      };
    } else {
      nextBtn.textContent = 'Next →';
      nextBtn.onclick = () => demoNav(1);
    }
  }
}

function startDemoAutoPlay() {
  clearInterval(window._demoTimer);
  window._demoTimer = setInterval(() => {
    if (currentDemoStep < TOTAL_DEMO_STEPS - 1) {
      currentDemoStep++;
      updateDemoStep();
    } else {
      clearInterval(window._demoTimer);
    }
  }, 4000);
}

// Close demo on overlay click
document.addEventListener('click', (e) => {
  if (e.target && e.target.id === 'demoModal') closeDemoModal();
});

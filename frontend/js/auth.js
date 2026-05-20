/* =============================================
   KisanMitra – Auth JS
   Handles: Login, Signup, JWT, Session
   ============================================= */

const API_BASE = '/api';

// ---- Check if already logged in ----
document.addEventListener('DOMContentLoaded', () => {
  const token = localStorage.getItem('km-token');
  const user = JSON.parse(localStorage.getItem('km-user') || 'null');
  if (token && user) {
    updateNavForLoggedIn(user);
  }
});

function updateNavForLoggedIn(user) {
  const signupBtn = document.getElementById('signupBtn');
  const loginBtn = document.getElementById('loginBtn');
  if (signupBtn) {
    signupBtn.textContent = `👤 ${user.name?.split(' ')[0] || 'Account'}`;
    signupBtn.onclick = showUserMenu;
  }
  if (loginBtn) {
    loginBtn.textContent = 'Logout';
    loginBtn.onclick = logout;
  }
}

function logout() {
  localStorage.removeItem('km-token');
  localStorage.removeItem('km-user');
  showToast('✅ Logged out successfully');
  location.reload();
}

function showUserMenu() {
  // Could show a dropdown with profile options
  showToast('👤 Profile feature coming soon!');
}

/* ========================
   LOGIN FORM
======================== */
document.getElementById('loginForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = document.getElementById('loginEmail').value;
  const password = document.getElementById('loginPassword').value;
  const msgEl = document.getElementById('loginMsg');

  msgEl.textContent = '';
  const btn = e.target.querySelector('button');
  btn.textContent = 'Logging in...';
  btn.disabled = true;

  try {
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();

    if (res.ok) {
      localStorage.setItem('km-token', data.token);
      localStorage.setItem('km-user', JSON.stringify(data.user));
      closeModal();
      updateNavForLoggedIn(data.user);
      showToast(`✅ Welcome back, ${data.user.name?.split(' ')[0] || 'Farmer'}!`);
    } else {
      msgEl.className = 'auth-msg error';
      msgEl.textContent = data.message || 'Login failed. Check credentials.';
    }
  } catch (err) {
    // Demo mode – simulate login
    msgEl.className = 'auth-msg error';
    msgEl.textContent = 'Backend not connected. Running in demo mode.';
  }

  btn.textContent = 'Login';
  btn.disabled = false;
});

/* ========================
   SIGNUP FORM
======================== */
document.getElementById('signupForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = document.getElementById('signupName').value;
  const phone = document.getElementById('signupPhone').value;
  const email = document.getElementById('signupEmail').value;
  const state = document.getElementById('signupState').value;
  const password = document.getElementById('signupPassword').value;
  const msgEl = document.getElementById('signupMsg');

  msgEl.textContent = '';

  if (password.length < 6) {
    msgEl.className = 'auth-msg error';
    msgEl.textContent = 'Password must be at least 6 characters.';
    return;
  }

  const btn = e.target.querySelector('button');
  btn.textContent = 'Creating account...';
  btn.disabled = true;

  try {
    const res = await fetch(`${API_BASE}/auth/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, phone, email, state, password })
    });
    const data = await res.json();

    if (res.ok) {
      localStorage.setItem('km-token', data.token);
      localStorage.setItem('km-user', JSON.stringify(data.user));
      closeModal();
      updateNavForLoggedIn(data.user);
      showToast(`🌱 Welcome to KisanMitra, ${name.split(' ')[0]}!`);
    } else {
      msgEl.className = 'auth-msg error';
      msgEl.textContent = data.message || 'Signup failed. Please try again.';
    }
  } catch (err) {
    msgEl.className = 'auth-msg error';
    msgEl.textContent = 'Backend not connected. Running in demo mode.';
  }

  btn.textContent = 'Create Account';
  btn.disabled = false;
});

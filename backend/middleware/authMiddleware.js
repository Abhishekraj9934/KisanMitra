/**
 * Auth Middleware – JWT Verification
 */

const jwt = require('jsonwebtoken');
const User = require('../models/User');

/* ========================
   PROTECT ROUTE (Required Auth)
======================== */
const protect = async (req, res, next) => {
  let token;

  // Get token from header
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
    token = req.headers.authorization.split(' ')[1];
  } else if (req.cookies?.token) {
    token = req.cookies.token;
  }

  if (!token) {
    return res.status(401).json({ success: false, message: 'Not authorized. Please login.' });
  }

  try {
    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'kisanmitra-secret-2025');
    req.user = await User.findById(decoded.id).select('-password');

    if (!req.user) {
      return res.status(401).json({ success: false, message: 'User not found. Please login again.' });
    }
    if (!req.user.isActive) {
      return res.status(401).json({ success: false, message: 'Account deactivated. Contact support.' });
    }

    next();
  } catch (err) {
    return res.status(401).json({ success: false, message: 'Invalid or expired token. Please login again.' });
  }
};

/* ========================
   OPTIONAL AUTH (Works for both guests and logged-in users)
======================== */
const optionalAuth = async (req, res, next) => {
  let token;
  if (req.headers.authorization?.startsWith('Bearer ')) {
    token = req.headers.authorization.split(' ')[1];
  }
  if (token) {
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'kisanmitra-secret-2025');
      req.user = await User.findById(decoded.id).select('-password');
    } catch (e) { /* silent – proceed as guest */ }
  }
  next();
};

/* ========================
   ADMIN ONLY
======================== */
const adminOnly = (req, res, next) => {
  if (req.user?.role !== 'admin') {
    return res.status(403).json({ success: false, message: 'Admin access required.' });
  }
  next();
};

/* ========================
   GENERATE JWT
======================== */
const generateToken = (userId) => {
  return jwt.sign(
    { id: userId },
    process.env.JWT_SECRET || 'kisanmitra-secret-2025',
    { expiresIn: process.env.JWT_EXPIRE || '7d' }
  );
};

module.exports = { protect, optionalAuth, adminOnly, generateToken };

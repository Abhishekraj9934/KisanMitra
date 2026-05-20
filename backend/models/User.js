/**
 * User Model – MongoDB Schema
 * Stores farmer registration data
 */

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  // Basic Info
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    maxlength: [100, 'Name cannot exceed 100 characters']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\S+@\S+\.\S+$/, 'Invalid email format']
  },
  phone: {
    type: String,
    trim: true,
    match: [/^[6-9]\d{9}$/, 'Invalid Indian phone number']
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: [6, 'Password must be at least 6 characters'],
    select: false  // Don't return password in queries by default
  },

  // Farmer Profile
  state: { type: String, trim: true },
  district: { type: String, trim: true },
  landArea: { type: Number, default: 0 },          // in acres
  primaryCrops: [{ type: String }],
  preferredLanguage: { type: String, enum: ['en', 'hi'], default: 'en' },

  // Account
  role: { type: String, enum: ['farmer', 'admin', 'expert'], default: 'farmer' },
  isActive: { type: Boolean, default: true },
  isVerified: { type: Boolean, default: false },
  profileImage: { type: String },

  // Stats
  advisoriesGenerated: { type: Number, default: 0 },
  lastActive: { type: Date, default: Date.now }
}, {
  timestamps: true   // Adds createdAt and updatedAt automatically
});

/* ========================
   HOOKS
======================== */
// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

/* ========================
   METHODS
======================== */
// Compare password for login
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Return user without sensitive data
userSchema.methods.toPublic = function() {
  const obj = this.toObject();
  delete obj.password;
  delete obj.__v;
  return obj;
};

/* ========================
   INDEXES
======================== */
userSchema.index({ email: 1 });
userSchema.index({ state: 1 });
userSchema.index({ createdAt: -1 });

module.exports = mongoose.model('User', userSchema);

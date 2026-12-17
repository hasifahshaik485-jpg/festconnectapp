const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const config = require('../config/env');
const User = require('../models/User');
const { AppError } = require('../utils/AppError');

function safeUser(user) {
  return { id: user._id.toString(), name: user.name, email: user.email };
}

function issueToken(user) {
  return jwt.sign({ sub: user._id.toString(), email: user.email, role: user.role }, config.jwtSecret, {
    algorithm: 'HS256',
    expiresIn: '2h',
    issuer: config.jwtIssuer,
    audience: config.jwtAudience
  });
}

async function register(input) {
  const existing = await User.findOne({ email: input.email });
  if (existing) throw new AppError(409, 'CONFLICT', 'An account with this email already exists.');
  const passwordHash = await bcrypt.hash(input.password, 12);
  try {
    const user = await User.create({ name: input.name, email: input.email, passwordHash });
    return { user: safeUser(user), token: issueToken(user) };
  } catch (error) {
    if (error.code === 11000) throw new AppError(409, 'CONFLICT', 'An account with this email already exists.');
    throw error;
  }
}

async function login(input) {
  const user = await User.findOne({ email: input.email }).select('+passwordHash');
  if (!user || !(await bcrypt.compare(input.password, user.passwordHash))) {
    throw new AppError(401, 'UNAUTHORIZED', 'Email or password is incorrect.');
  }
  return { user: safeUser(user), token: issueToken(user) };
}

async function getById(id) {
  const user = await User.findById(id);
  if (!user) throw new AppError(401, 'UNAUTHORIZED', 'Your account is no longer available.');
  return safeUser(user);
}

module.exports = { register, login, getById };

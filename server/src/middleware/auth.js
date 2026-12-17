const jwt = require('jsonwebtoken');
const config = require('../config/env');
const { AppError } = require('../utils/AppError');

function requireAuth(req, _res, next) {
  const header = req.get('authorization') || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : '';
  if (!token) return next(new AppError(401, 'UNAUTHORIZED', 'Sign in to continue.'));
  try {
    req.auth = jwt.verify(token, config.jwtSecret, {
      algorithms: ['HS256'],
      issuer: config.jwtIssuer,
      audience: config.jwtAudience
    });
    return next();
  } catch (_error) {
    return next(new AppError(401, 'UNAUTHORIZED', 'Your session is invalid or has expired.'));
  }
}

module.exports = { requireAuth };

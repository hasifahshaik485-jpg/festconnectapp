require('dotenv').config({ path: process.env.ENV_FILE || '.env' });

const isProduction = process.env.NODE_ENV === 'production';
const jwtSecret = process.env.JWT_SECRET || (!isProduction ? 'local-only-change-me-please-32chars' : '');

if (isProduction && jwtSecret.length < 32) {
  throw new Error('JWT_SECRET must be configured with at least 32 characters in production.');
}

module.exports = Object.freeze({
  nodeEnv: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT) || 4000,
  clientOrigin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
  mongoUri: process.env.MONGODB_URI || 'mongodb://localhost:27017/festconnect',
  jwtSecret,
  jwtIssuer: process.env.JWT_ISSUER || 'festconnect-api',
  jwtAudience: process.env.JWT_AUDIENCE || 'festconnect-web',
  uploadDir: process.env.UPLOAD_DIR || 'server/uploads',
  maxUploadBytes: Number(process.env.MAX_UPLOAD_BYTES) || 5 * 1024 * 1024,
  cloudinaryUrl: process.env.CLOUDINARY_URL || ''
});

const express = require('express');
const multer = require('multer');
const config = require('../config/env');
const controller = require('../controllers/uploadController');
const { requireAuth } = require('../middleware/auth');
const { validate } = require('../middleware/validate');
const { uploadSchema } = require('../schemas');
const { AppError } = require('../utils/AppError');

const allowedTypes = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/gif']);
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: config.maxUploadBytes, files: 1 },
  fileFilter: (_req, file, callback) => {
    if (!allowedTypes.has(file.mimetype)) return callback(new AppError(400, 'VALIDATION_ERROR', 'Upload a JPEG, PNG, WebP, or GIF image.'));
    callback(null, true);
  }
});

const router = express.Router();
router.post('/image', requireAuth, upload.single('image'), (req, _res, next) => {
  if (!req.file) return next(new AppError(400, 'VALIDATION_ERROR', 'Choose an image to upload.'));
  return next();
}, validate(uploadSchema, 'file'), controller.uploadImage);

module.exports = router;

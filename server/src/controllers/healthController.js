const mongoose = require('mongoose');
const { cloudinaryReady } = require('../services/uploadService');

function health(_req, res) {
  const database = mongoose.connection.readyState === 1;
  const status = database ? 'healthy' : 'unhealthy';
  res.status(database ? 200 : 503).json({
    status,
    services: {
      mongodb: database ? 'healthy' : 'disconnected',
      cloudinary: cloudinaryReady() ? 'configured' : 'local-upload-fallback'
    }
  });
}

module.exports = { health };

const path = require('path');
const fs = require('fs');
const { v2: cloudinary } = require('cloudinary');
const config = require('../config/env');

async function storeImage(file) {
  if (config.cloudinaryUrl) {
    return new Promise((resolve, reject) => {
      cloudinary.uploader.upload_stream(
        { folder: 'festconnect/events', resource_type: 'image' },
        (error, result) => {
          if (error) return reject(error);
          resolve({ imageUrl: result.secure_url, publicId: result.public_id });
        }
      ).end(file.buffer);
    });
  }

  const directory = path.resolve(config.uploadDir);
  await fs.promises.mkdir(directory, { recursive: true });
  const extension = ({ 'image/jpeg': '.jpg', 'image/png': '.png', 'image/webp': '.webp', 'image/gif': '.gif' })[file.mimetype];
  const publicId = `local-${Date.now()}-${require('crypto').randomBytes(5).toString('hex')}`;
  const filename = `${publicId}${extension}`;
  await fs.promises.writeFile(path.join(directory, filename), file.buffer, { flag: 'wx' });
  return { imageUrl: `/uploads/${filename}`, publicId };
}

function cloudinaryReady() {
  return Boolean(config.cloudinaryUrl);
}

module.exports = { storeImage, cloudinaryReady };

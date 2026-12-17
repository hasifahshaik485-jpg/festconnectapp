const { storeImage } = require('../services/uploadService');
const asyncHandler = require('../utils/asyncHandler');
const { AppError } = require('../utils/AppError');

function matchesImageSignature(file) {
  const bytes = file.buffer;
  if (file.mimetype === 'image/jpeg') return bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  if (file.mimetype === 'image/png') return bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
  if (file.mimetype === 'image/webp') return bytes.toString('ascii', 0, 4) === 'RIFF' && bytes.toString('ascii', 8, 12) === 'WEBP';
  if (file.mimetype === 'image/gif') return ['GIF87a', 'GIF89a'].includes(bytes.toString('ascii', 0, 6));
  return false;
}

const uploadImage = asyncHandler(async (req, res) => {
  if (!matchesImageSignature(req.file)) {
    throw new AppError(400, 'VALIDATION_ERROR', 'The uploaded file content does not match an allowed image type.');
  }
  const uploaded = await storeImage(req.file);
  res.json(uploaded);
});

module.exports = { uploadImage };

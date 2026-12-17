const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 140 },
  description: { type: String, required: true, maxlength: 4000 },
  date: { type: Date, required: true, index: true },
  startTime: { type: String, default: '18:00' },
  endTime: { type: String, default: '21:00' },
  category: { type: String, required: true, trim: true, index: true },
  area: { type: String, required: true, trim: true, index: true },
  venue: { type: String, required: true, trim: true },
  price: { type: Number, required: true, min: 0 },
  imageUrl: { type: String, required: true },
  organizer: { type: String, required: true, trim: true },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });

module.exports = mongoose.models.Event || mongoose.model('Event', eventSchema);

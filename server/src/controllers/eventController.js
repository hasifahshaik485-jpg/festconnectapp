const Event = require('../models/Event');
const { AppError } = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');

function toEvent(document) {
  const event = document.toObject ? document.toObject() : document;
  return {
    id: event._id.toString(),
    title: event.title,
    description: event.description,
    date: new Date(event.date).toISOString().slice(0, 10),
    startTime: event.startTime,
    endTime: event.endTime,
    category: event.category,
    area: event.area,
    venue: event.venue,
    price: event.price,
    imageUrl: event.imageUrl,
    organizer: event.organizer
  };
}

const listEvents = asyncHandler(async (req, res) => {
  const { search, date, category } = req.query;
  const filter = {};
  if (date) {
    const start = new Date(`${date}T00:00:00.000Z`);
    const end = new Date(`${date}T23:59:59.999Z`);
    filter.date = { $gte: start, $lte: end };
  }
  if (category) filter.category = category;
  if (search) {
    const escaped = search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(escaped, 'i');
    filter.$or = [{ title: regex }, { description: regex }, { area: regex }, { venue: regex }, { category: regex }];
  }
  const [documents, total] = await Promise.all([
    Event.find(filter).sort({ date: 1, createdAt: -1 }).limit(100),
    Event.countDocuments(filter)
  ]);
  res.json({ events: documents.map(toEvent), total });
});

const getEvent = asyncHandler(async (req, res) => {
  const event = await Event.findById(req.params.id);
  if (!event) throw new AppError(404, 'NOT_FOUND', 'This event could not be found.');
  res.json({ event: toEvent(event) });
});

const createEvent = asyncHandler(async (req, res) => {
  const event = await Event.create({
    ...req.body,
    organizer: req.body.organizer || req.auth.name || req.auth.email,
    createdBy: req.auth.sub
  });
  res.status(201).json({ event: toEvent(event) });
});

module.exports = { listEvents, getEvent, createEvent };

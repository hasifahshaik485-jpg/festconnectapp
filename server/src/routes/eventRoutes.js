const express = require('express');
const controller = require('../controllers/eventController');
const { requireAuth } = require('../middleware/auth');
const { validate } = require('../middleware/validate');
const { eventSchema, eventQuerySchema, idParamSchema } = require('../schemas');

const router = express.Router();
router.get('/', validate(eventQuerySchema, 'query'), controller.listEvents);
router.get('/:id', validate(idParamSchema, 'params'), controller.getEvent);
router.post('/', requireAuth, validate(eventSchema), controller.createEvent);

module.exports = router;

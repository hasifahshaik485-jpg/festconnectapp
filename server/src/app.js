const path = require('path');
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const pinoHttp = require('pino-http');
const config = require('./config/env');
const authRoutes = require('./routes/authRoutes');
const eventRoutes = require('./routes/eventRoutes');
const uploadRoutes = require('./routes/uploadRoutes');
const { health } = require('./controllers/healthController');
const { errorHandler } = require('./middleware/errorHandler');
const { AppError } = require('./utils/AppError');

const app = express();
app.disable('x-powered-by');
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use(cors({ origin: config.clientOrigin.split(',').map((origin) => origin.trim()), credentials: false }));
app.use(express.json({ limit: '1mb' }));
app.use(pinoHttp({
  redact: ['req.headers.authorization', 'req.headers.cookie'],
  customLogLevel: (_req, res, error) => error || res.statusCode >= 500 ? 'error' : res.statusCode >= 400 ? 'warn' : 'info'
}));
app.use('/uploads', express.static(path.resolve(config.uploadDir), { maxAge: '1d', immutable: false }));
app.get('/api/health', health);
app.use('/api/auth', authRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/uploads', uploadRoutes);
app.get('/api/openapi.json', (_req, res) => res.sendFile(path.resolve(__dirname, '../openapi.json')));
app.use('/api', (_req, _res, next) => next(new AppError(404, 'NOT_FOUND', 'API route not found.')));
app.use((_req, _res, next) => next(new AppError(404, 'NOT_FOUND', 'Page not found.')));
app.use(errorHandler);

module.exports = { app };

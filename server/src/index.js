const { app } = require('./app');
const { connectDatabase } = require('./config/database');
const config = require('./config/env');

async function start() {
  await connectDatabase();
  const server = app.listen(config.port, () => {
    console.info(`FestConnect API listening on http://localhost:${config.port}`);
  });
  const shutdown = () => server.close(() => process.exit(0));
  process.once('SIGINT', shutdown);
  process.once('SIGTERM', shutdown);
}

start().catch((error) => {
  console.error('Unable to start FestConnect API:', error.message);
  process.exitCode = 1;
});

const express = require('express');
const logger = require('./logger');
const routes = require('./routes');

const app = express();
app.use(routes);

function start(port = process.env.PORT || 3000) {
  logger.info('[MAIN] Starting');
  const server = app.listen(port, () => {
    logger.info(`[MAIN] Listening on port ${port}`);
  });

  // siisti sulkeminen
  const shutdown = () => {
    logger.info('[MAIN] Stopping');
    server.close(() => process.exit(0));
  };
  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);

  return server;
}

module.exports = { app, start };

// jos ajetaan suoraan: node src/main.js
if (require.main === module) {
  start();
}
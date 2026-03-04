const express = require('express');
const logger = require('./logger');
const counter = require('./counter');

const router = express.Router();

function logEndpoint(req) {
  logger.info(`[ENDPOINT] ${req.method} '${req.path}'`);
}

router.get('/counter-read', (req, res) => {
  logEndpoint(req);
  const value = counter.read();
  res.json({ count: value });
});

router.get('/counter-increase', (req, res) => {
  logEndpoint(req);
  const value = counter.increase();
  res.json({ count: value });
});

router.get('/counter-reset', (req, res) => {
  logEndpoint(req);
  const value = counter.reset();
  res.json({ count: value });
});

module.exports = router;
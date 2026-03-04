const logger = require('./logger');

let count = 0;

function read() {
  logger.info(`[COUNTER] read ${count}`);
  return count;
}

function increase() {
  count += 1;
  logger.info(`[COUNTER] increase ${count}`);
  return count;
}

function reset() {
  count = 0;
  logger.info(`[COUNTER] zeroed ${count}`);
  return count;
}

// testejä varten
function _set(value) {
  count = value;
}

module.exports = { read, increase, reset, _set };


#!/usr/bin/env node
const arg = require('arg');
const getConfig = require('../src/config/config-mgr');
const start = require('../src/commands/start');
const logger = require('../src/logger')('bin');

try {
  const args = arg({
    '--start': Boolean,
    '--build': Boolean,
  });

  logger.debug('Received args', args);

  if (args['--start']) {
    const config = getConfig();
    start(config);
  }
} catch (e) {
  logger.warning(e.message);
  console.log();
  usage();
}

function usage() {
  logger.log(`tool [CMD]
  --start\tStarts the app
  --build\tBuilds the app`);
}

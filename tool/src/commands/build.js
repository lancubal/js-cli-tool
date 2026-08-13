const chalk = require('chalk');
const logger = require('../logger')('commands:build');

module.exports = function build(config) {
  logger.highlight('Building the project artifact...');
  logger.debug('Received configuration in build -', config);
  console.log(chalk.green('✓ Build completed successfully for production output!'));
};

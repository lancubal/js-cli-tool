const chalk = require('chalk');

module.exports = function start(config) {
  console.log(chalk.cyan.bold('  Starting the app  '));
  console.log(chalk.gray('Received configuration in start -'), config);
};

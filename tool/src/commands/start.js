const express = require('express');
const boxen = require('boxen');
const ora = require('ora');
const chalk = require('chalk');
const logger = require('../logger')('commands:start');

module.exports = function start(config) {
  logger.highlight('Starting the application...');
  logger.debug('Received configuration in start -', config);

  const spinner = ora('Spinning up development web server...').start();

  setTimeout(() => {
    const port = config.port || 1234;
    const app = express();

    app.get('/', (req, res) => {
      res.send(`
        <html>
          <head><title>Tool Demo App</title></head>
          <body style="font-family: system-ui; text-align: center; padding: 50px; background: #0f172a; color: #f8fafc;">
            <h1 style="color: #38bdf8;">🚀 Server running via Node CLI tool!</h1>
            <p>Configured Port: <strong>${port}</strong></p>
          </body>
        </html>
      `);
    });

    const server = app.listen(port, () => {
      spinner.succeed(chalk.green('Server initialized successfully!'));

      const boxMessage = [
        chalk.bold.cyan('App Server Active'),
        '',
        `Local URL:  ${chalk.underline.blue(`http://localhost:${port}`)}`,
        `Config:     ${chalk.yellow(`port ${port}`)}`
      ].join('\n');

      console.log('\n' + boxen(boxMessage, {
        padding: 1,
        margin: 1,
        borderColor: 'cyan',
        borderStyle: 'round'
      }));

      // Automatically close after 3 seconds for demo purposes
      setTimeout(() => {
        logger.debug('Auto-closing server after demo display');
        server.close();
        process.exit(0);
      }, 3000);
    });
  }, 1000);
};

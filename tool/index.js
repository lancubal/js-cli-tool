#!/usr/bin/env node
const arg = require('arg');
const chalk = require('chalk');
const pkgUp = require('pkg-up');

try {
  const args = arg({
    '--start': Boolean,
    '--build': Boolean,
  });

  if (args['--start']) {
    const pkgPath = pkgUp.sync({ cwd: process.cwd() });
    if (pkgPath) {
      const pkg = require(pkgPath);
      if (pkg.tool) {
        console.log('Found configuration', pkg.tool);
      } else {
        console.log(chalk.yellow('Could not find configuration, using default'));
      }
    } else {
      console.log(chalk.yellow('Could not find package.json, using default'));
    }
    console.log(chalk.cyan.bold('starting the app'));
  }
} catch (e) {
  console.log(chalk.yellow(e.message));
  console.log();
  usage();
}

function usage() {
  console.log(`${chalk.bold('tool [CMD]')}
  ${chalk.cyan('--start')}\tStarts the app
  ${chalk.cyan('--build')}\tBuilds the app`);
}

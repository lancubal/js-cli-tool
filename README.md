# js-cli-tool

A command-line interface (CLI) tool built with Node.js and JavaScript, based on the tutorial [Create your own CLI tool](https://citw.dev/tutorial/create-your-own-cli-tool) by Code in the Web.

## Features

- **CLI Flag Parsing**: Uses `arg` for parsing options (`--start`, `--build`).
- **Multi-source Configuration**: Uses `cosmiconfig` to load configuration from `package.json` or `tool.config.js`.
- **JSON Schema Validation**: Validates user configurations using `ajv` and `better-ajv-errors`.
- **Namespaced Logging & Debugging**: Scoped logger using `chalk` and `debug` package (`DEBUG=* npx tool --start`).
- **Rich Developer Experience (DX)**: Visual feedback with spinners (`ora`), boxes (`boxen`), and colors (`chalk`).

## Usage

### Install / Link locally
```bash
cd tool
npm link

cd ../testProject
npm link tool
```

### Run commands
```bash
# Start development server on configured port
npx tool --start

# Build production artifacts
npx tool --build

# Run with verbose namespaced debug logs
DEBUG=* npx tool --start
```

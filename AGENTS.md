# Repository Guidelines

## Project Structure

ShopLedger is a CommonJS Node.js and Express app for checkout, inventory, Khata credit, and GST invoicing. `server.js` serves the browser UI and mounts the API routers. `config.js` contains shop settings, tax rates, and coupons.

- `routes/` handles HTTP requests for orders, products, customers, and reports. Keep business rules in `lib/`, where inventory, pricing, invoicing, and ledger logic can be tested directly.
- `public/` contains the static HTML, CSS, and browser JavaScript. `docs/architecture.svg` maps the modules and order flow.
- `data/db.json` is the application's persistent JSON store. `test/` contains automated tests.

## Development Commands

- `npm install` installs the dependencies declared in `package.json`.
- `npm start` runs `node server.js`. Open `http://localhost:3000` when using the default port.
- `node --test` runs the test suite. Use `node --test test/inventory.test.js` to run the inventory tests alone. The `npm test` script is a placeholder.

The app serves static assets directly and has no build step.

## Coding Style

Use two-space indentation, single quotes, and semicolons in JavaScript. Follow the surrounding CommonJS patterns and use camelCase for functions and variables. Keep filenames short and lowercase, such as `inventory.js`. The repository has no configured linter or formatter.

## Testing

Use Node's built-in `node:test` and `node:assert/strict`. Name test files `*.test.js` and describe the behavior each test verifies. Write characterization tests before changing behavior. Use in-memory fixtures for every test. Tests must never read or write `data/db.json`. No coverage threshold is configured.

## Commits and Pull Requests

Follow the history's short, lowercase, descriptive subjects, such as `express routes for products and orders`. In pull requests, summarize the behavior change, link the ticket when available, and report the tests run. Include screenshots for visible UI changes.

## Current Inventory Ticket

Use the smallest fix and add no dependencies. Application changes are limited to `lib/inventory.js` and `cancel()` in `lib/orders.js`. Cover checkout at exactly the sellable quantity and cancellation restoring physical stock using the saved line's `id`.

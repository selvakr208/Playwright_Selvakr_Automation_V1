# Playwright TypeScript Automation Framework

## Overview

This project is a hands-on learning and test automation project using Playwright with TypeScript. It demonstrates UI and API automation concepts and reusable test framework components.

## Technologies Used

- Playwright
- TypeScript
- Node.js and npm
- Git and GitHub

## Concepts Covered

- Locators, assertions and auto-waiting
- Page Object Model (POM)
- API testing and network mocking
- Custom fixtures and worker-scoped fixtures
- Fixture dependencies
- Environment-specific configuration
- Test suites and tags
- Cross-browser testing

## Prerequisites

- Node.js (a version supported by your Playwright release)
- npm
- Git

## Installation

Clone the repository using its GitHub clone URL, then open the project directory in a terminal.

Install dependencies:

```bash
npm ci
```

Install Playwright browsers:

```bash
npx playwright install
```

## Running Tests

Run all tests:

```bash
npx playwright test
```

Run tests in Chromium (if configured):

```bash
npx playwright test --project=chromium
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

Run tests in UI mode:

```bash
npx playwright test --ui
```

Run smoke tests (where tagged):

```bash
npx playwright test --grep @smoke
```

## Environment Configuration

The project uses environment files such as `.env` and `.env.qa` for environment-specific settings. Create these locally with the values required by your configuration. For example:

```dotenv
URL=https://example.com
```

Replace the example URL with your application URL. Do not commit credentials, tokens or private environment files to GitHub.

## Test Reports

To open the HTML report after a run with the HTML reporter enabled:

```bash
npx playwright show-report
```

## Learning Objective

To strengthen practical knowledge of TypeScript and Playwright and develop a reusable, maintainable test automation framework.

## Author

Selvakumar Elaiyaperumal

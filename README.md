# Playwright

End-to-end browser tests written with [Playwright Test](https://playwright.dev) in JavaScript. The tests run against [The Internet](https://the-internet.herokuapp.com), a public practice site for test automation.

## Tests

| File | What it covers |
| --- | --- |
| `tests/dropdown.spec.js` | Selects options from a dropdown by value |
| `tests/form-validation.spec.js` | Fills in and submits the form validation page (username, email, age, password, terms checkbox) |
| `tests/two-factor.spec.js` | Logs in through the two-factor flow, reads the one-time code from the page, verifies it, and logs out |

## Prerequisites

- Node.js 18 or later
- npm
- Git

## Setup

```bash
git clone https://github.com/meprincetiwari/Playwright.git
cd Playwright
npm install
npx playwright install firefox
```

## Running Tests

Run all tests:

```bash
npx playwright test
```

Run one test file:

```bash
npx playwright test tests/dropdown.spec.js
```

Run with the browser visible:

```bash
npx playwright test --headed
```

Debug step by step:

```bash
npx playwright test --debug
```

## Configuration

Settings are in `playwright.config.js`:

- Test directory: `./tests`
- Browser: Firefox (Desktop Firefox profile), viewport 1920x1080
- Screenshots, video and traces are recorded for every test
- Tests run in parallel; retries are set to 2
- On CI, tests run with one worker and `test.only` fails the build
- Reporter: HTML

## Reports

After a run, open the HTML report:

```bash
npx playwright show-report
```

Output is written to `playwright-report/` and `test-results/`, both of which are git-ignored.

To open a recorded trace:

```bash
npx playwright show-trace test-results/<test-folder>/trace.zip
```

## Project Structure

```
.
├── tests/
│   ├── dropdown.spec.js
│   ├── form-validation.spec.js
│   └── two-factor.spec.js
├── playwright.config.js
├── package.json
└── package-lock.json
```

## Author

Prince Tiwari - [@meprincetiwari](https://github.com/meprincetiwari)

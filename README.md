# SkyBook — Booking Flow Test Lab

A small, runnable booking demo with automated **unit**, **React component**, and **Playwright end-to-end** tests. The booking and payment services are intentionally mocked; this project does not make real reservations or charge money.

## Requirements

- Node.js 20.19+ or 22.12+ (recommended)
- npm (included with Node.js)
- Internet access for the first dependency install and Playwright browser install

## Install and run (Windows PowerShell)

Open PowerShell in this project folder and run:

```powershell
npm install
npx playwright install chromium
npm run dev
```

Open the local URL printed by Vite (normally `http://127.0.0.1:5173`). Keep that terminal open while using the app. Press `Ctrl+C` to stop it.

## Run automated tests

Open a second PowerShell terminal in the same folder:

```powershell
npm test
npm run test:coverage
npm run build
npm run e2e
```

Run all checks in sequence with:

```powershell
npm run test:all
```

Playwright starts the Vite server automatically at `http://127.0.0.1:4173`, so you do not need to start the app manually before `npm run e2e`.

## Test layers and coverage

| Layer | File(s) | Scenarios | Bug prevented |
|---|---|---|---|
| Unit | `src/cart.test.js` | 6 total-calculation cases: multiple items, empty cart, default quantity, missing/invalid price, negative values, zero price | Incorrect checkout amount or `NaN` total |
| Component | `src/components/Cart.test.jsx` | Add/remove interaction callback, night changes, empty state, displayed total | Cart controls not updating or misleading empty state |
| Component | `src/components/TravellerForm.test.jsx` | Required name, malformed email, valid submit, error summary | Invalid traveller details reaching checkout |
| Component | `src/components/SearchResults.test.jsx` | Loading, results, error, retry, empty response | Stuck loading state or missing recovery path |
| End-to-end | `e2e/booking-flow.spec.js` | Search → cart → login → traveller → mock payment → confirmation; logged-out gate; payment failure and recovery | Broken integration between booking steps or failure recovery |

## Mocking strategy

- Search results are local mock data (`src/components/SearchResults.jsx`); component tests inject success, empty, and rejected promises.
- Login uses `sessionStorage` and a demo-only login action.
- Payment is simulated by buttons and never contacts a payment provider.
- Playwright uses role- and label-based locators. No fixed sleeps are used. The web server is started automatically by Playwright, and traces/screenshots/videos are retained on failures.

## Coverage report

Run `npm run test:coverage`. Vitest prints a coverage summary in the terminal and writes an HTML report to `coverage/index.html`.

## Notes / scope

- This is a testable demo, not a production booking platform.
- The Playwright configuration currently targets Chromium. To run other browsers, add Playwright projects for Firefox and WebKit and install those browsers with `npx playwright install`.
- Automated tests do not replace manual accessibility checks with keyboard-only navigation, screen readers, browser zoom, and contrast tools.

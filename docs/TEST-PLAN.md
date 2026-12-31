# Booking Flow Test Plan

## A. Unit and component tests

1. Cart total calculation: cover normal multiple-line calculation, empty cart, missing quantity, missing/invalid price, negative values, and zero price.
2. Cart component: verify the empty state, line-item display, total display, remove callback, and nights-change callback.
3. Traveller form: verify required name, invalid email, error summary, and successful valid submission.
4. Search results: verify loading, successful results, error state, retry, and empty state using injected mock promises.

## B. End-to-end tests

1. Successful journey: search results → cart → login → traveller details → mock payment → confirmation.
2. Logged-out guard: checkout requires the demo login step.
3. Payment failure: show a clear error and allow the user to retry successfully.

## Execution and evidence

- Unit/component: `npm test`
- Coverage: `npm run test:coverage`
- Production build: `npm run build`
- Browser E2E: `npm run e2e`
- Playwright HTML report: `npx playwright show-report`

Do not report a test as passed unless the command has actually completed successfully in the target environment. Attach the generated report or screenshots when submitting evidence.

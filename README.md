# Incubate by Salesplat — Playwright E2E Test Suite (JavaScript + POM)

End-to-end automation tests for `https://test-incubate.mysalesplat.com/` built with **Playwright**, **JavaScript**, and the **Page Object Model (POM)** pattern.

## Project Structure

```text
mysalesplat-e2e-tests/
├── playwright.config.js          # Playwright config (Chromium desktop + Mobile Chrome)
├── package.json                  # Scripts and dependencies
├── fixtures/
│   └── testFixtures.js           # Custom Playwright fixtures injecting Page Objects
├── pages/
│   ├── BasePage.js               # Shared navigation, footer, and accordion helpers
│   ├── HomePage.js               # Landing page (/)
│   ├── MarketplacePage.js        # Course catalog, search, filters, pagination (/marketplace)
│   ├── CourseDetailPage.js       # Free and paid course detail pages (/courses/*)
│   ├── CohortsPage.js            # Cohort programs (/cohorts)
│   ├── RetainTiersPage.js        # RETAIN tracks and tier selection (/retain/tiers)
│   ├── ForCompaniesPage.js       # Corporate B2B plans (/for-companies)
│   ├── ForumsPage.js             # Community discussions and search (/forums)
│   └── LoginPage.js              # Login page UI and auth-guard verification (/login)
├── utils/
│   └── testData.js               # Centralized routes and test data constants
└── tests/
    ├── home.spec.js
    ├── marketplace.spec.js
    ├── course-detail.spec.js
    ├── cohorts.spec.js
    ├── retain-tiers.spec.js
    ├── for-companies.spec.js
    ├── forums.spec.js
    └── navigation-auth-guards.spec.js
```

## Setup & Execution

```bash
npm install
npx playwright install chromium
npm test
```

### Useful Scripts

- `npm test` — Run all E2E tests headless across configured projects
- `npm run test:chromium` — Run desktop Chromium suite only
- `npm run test:mobile` — Run mobile viewport tests only
- `npm run test:headed` — Run with visible browser window
- `npm run test:ui` — Open Playwright interactive UI mode
- `npm run report` — Open the HTML test report

## Scope & Auth Note

Authenticated flows (such as login submission and post-login checkout) are excluded from automated submission because `/login` includes bot-verification protection. Unauthenticated auth-guard redirects (`/cart`, `/panel` -> `/login`) and passive login form rendering are verified without submitting credentials.

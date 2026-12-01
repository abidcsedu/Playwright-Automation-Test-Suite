# 🎭 Playwright UI E2E Automation Framework

[![CI](https://github.com/abidcsedu/Playwright-Automation-Test-Suite/actions/workflows/ci.yml/badge.svg)](https://github.com/abidcsedu/Playwright-Automation-Test-Suite/actions/workflows/ci.yml)

A production-ready UI end-to-end automation framework built with **Playwright** and **TypeScript** for the DemoBlaze web app.

---

## 🚀 Features

- ✅ **UI E2E Testing** — Full user flows with Playwright's async API
- ✅ **Page Object Model** — Clean, reusable page abstractions extending `BasePage`
- ✅ **Custom Fixtures** — Auto-injected page objects via `test.extend()`
- ✅ **Data-Driven Tests** — External JSON test data with typed loaders
- ✅ **Tagged Tests** — `@smoke`, `@regression`, `@ui`, `@e2e`, etc.
- ✅ **Multi-Browser** — Chromium, Firefox, and WebKit support
- ✅ **Auth Persistence** — `storageState` for session reuse across tests
- ✅ **Console Logging** — Log levels for structured test output
- ✅ **CI/CD Ready** — GitHub Actions workflow for UI E2E tests

---

## 🛠️ Tech Stack

| Category          | Technology              |
| ----------------- | ----------------------- |
| Language          | TypeScript 5.x (strict) |
| Test Framework    | `@playwright/test`      |
| Data Generation   | `@faker-js/faker`       |
| Environment Mgmt  | `dotenv`                |
| CI/CD             | GitHub Actions          |
| Web App Under Test| [DemoBlaze](https://demoblaze.com) |

---

## 📂 Project Structure

```text
Playwright-UI-Automation/
├── .github/
│   └── workflows/
│       └── ci.yml                  # GitHub Actions CI (UI tests only)
├── env/
│   └── .env.example                # ✅ Template — safe to commit
├── fixtures/
│   ├── auth/                       # ❌ Gitignored — saved session state
│   ├── base.fixtures.ts            # Custom test object with page-object injection
│   └── uiTestData.json             # Login, product, order test data
├── pages/
│   ├── base.page.ts                # Abstract BasePage (shared helpers)
│   ├── home.page.ts                # Category browsing POM
│   ├── login.page.ts               # Login/logout POM
│   ├── signup.page.ts              # Signup POM
│   ├── product.page.ts             # Product selection POM
│   ├── cart.page.ts                # Cart operations POM
│   └── order.page.ts               # Order placement POM
├── tests/
│   ├── setup/
│   │   └── auth.setup.ts           # Auth setup — saves storageState
│   ├── auth.spec.ts                # Login/signup UI tests
│   └── e2e/
│       ├── cart.spec.ts            # Cart behavior tests
│       ├── catalog.spec.ts         # Catalog and product detail tests
│       └── checkout.spec.ts        # Checkout flow tests
├── utils/
│   ├── constants.ts                # Base URL constants
│   ├── dataLoader.ts               # Generic typed JSON loader
│   ├── helpers.ts                  # Unique data generators
│   └── logger.ts                   # Console logger with levels
├── logs/                           # ❌ Gitignored — generated log files
├── playwright-report/              # ❌ Gitignored — generated reports
├── test-results/                   # ❌ Gitignored — screenshots/videos
├── .gitignore
├── package.json
├── playwright.config.ts
├── tsconfig.json
└── README.md
```

---

## ⚙️ Setup

### Prerequisites

- Node.js ≥ 18 (LTS recommended)
- npm ≥ 9

### 1. Clone and install

```bash
git clone <repo-url>
cd Playwright-UI-Automation
npm install
```

### 2. Install Playwright browsers

```bash
npx playwright install --with-deps
```

### 3. Configure environment

```bash
cp env/.env.example env/.env
```

Edit `env/.env` and fill in your DemoBlaze test user credentials:

```env
BASE_URL=https://demoblaze.com
TEST_USERNAME=your_demoblaze_username
TEST_PASSWORD=your_demoblaze_password
LOG_LEVEL=DEBUG
```

> **DemoBlaze Account:** Register at [demoblaze.com](https://demoblaze.com) — click Sign up, create a username and password, then use those values above.

---

## ▶️ Running Tests

### All tests (all browsers)

```bash
npm run test:all
```

### UI tests (Chromium only)

```bash
npm run test:ui
```

### Headed mode

```bash
npm run test:headed
```

### By tag

```bash
npm run test:smoke
npm run test:regression
```

### Debug mode

```bash
npm run test:debug
```

### TypeScript check (no test execution)

```bash
npm run tsc:check
```

---

## 📊 Reports

After running tests, open the HTML report:

```bash
npm run test:report
```

The JSON report is at: `playwright-report/test-results.json`

---

## 🏷️ Test Tags

Use tags to run specific subsets of tests:

| Tag            | Tests                               |
| -------------- | ----------------------------------- |
| `@smoke`       | Critical path, quick validation     |
| `@regression`  | Full regression suite               |
| `@ui`          | Browser UI tests only               |
| `@auth`        | Auth flow tests                     |
| `@login`       | Login-specific tests                |
| `@signup`      | Signup-specific tests               |
| `@catalog`     | Catalog browsing tests              |
| `@filter`      | Category filtering tests            |
| `@pdp`         | Product detail page tests           |
| `@cart`        | Shopping cart tests                 |
| `@checkout`    | Checkout flow tests                 |
| `@e2e`         | Full end-to-end flows               |
| `@negative`    | Negative/error case tests           |

---

## 🔄 CI/CD with GitHub Actions

The workflow at `.github/workflows/ci.yml` runs on push/PR to `main`/`master`.

### Secrets to configure in GitHub repo settings:

| Secret          | Description                     |
| --------------- | ------------------------------- |
| `TEST_USERNAME` | DemoBlaze username for UI tests |
| `TEST_PASSWORD` | DemoBlaze password for UI tests |

---

## 🧩 Architecture

### Page Object Model

All pages extend `BasePage` which provides:
- `navigate()`, `reloadPage()`, `waitForLoadState()`
- `captureDialog()` — dialog message capture with race-condition safety

### Custom Fixtures

Import `test` from `fixtures/base.fixtures.ts` to get auto-injected page objects:

```typescript
import { test, expect } from "../../fixtures/base.fixtures";

test("my test", async ({ loginPage, cartPage }) => {
  await loginPage.openLoginModal();
  await loginPage.login("user", "pass");
});
```

### Data Loading

```typescript
import { loadTestData } from "../../utils/dataLoader";

interface MyData { /* ... */ }
const data = loadTestData<MyData>("fixtures/uiTestData.json");
```

### Logging

```typescript
import { logger } from "../../utils/logger";

logger.info("Test started");
logger.debug("Some debug details");
```

---

## 🌐 Target Application

| Application | URL                       | Test Type |
| ----------- | ------------------------- | --------- |
| DemoBlaze   | https://demoblaze.com     | UI / E2E  |

---

## 🙌 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/my-feature`
3. Write tests and ensure `npm run tsc:check` passes
4. Run `npm run test:ui` to verify your changes
5. Open a pull request

---

## 📬 Contact

For feedback or questions, reach out via GitHub Issues.

⭐ If you found this useful, please star the repository!

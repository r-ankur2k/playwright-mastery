window.SECTION = [
  {
    "id": "s3-1",
    "section": "Test Runner",
    "subtopic": "3.1 Test Anatomy",
    "title": "test() and expect()",
    "level": "basic",
    "why": "Every Playwright test is a test() block with the expect() global from Jest's API.",
    "summary": "Every Playwright test is a test() block with the expect() global from Jest's API.",
    "detail": {
      "why": "Every Playwright test is a test() block with the expect() global from Jest's API.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "import { test, expect } from '@playwright/test';\ntest('home shows title', async ({ page }) => {\n  await page.goto('/');\n  await expect(page).toHaveTitle(/My App/);\n});"
    }
  },
  {
    "id": "s3-2",
    "section": "Test Runner",
    "subtopic": "3.1 Test Anatomy",
    "title": "Hooks: beforeAll / afterAll / beforeEach / afterEach",
    "level": "basic",
    "why": "Hooks centralize setup/teardown; understanding their scopes prevents shared-state bugs.",
    "summary": "Hooks centralize setup/teardown; understanding their scopes prevents shared-state bugs.",
    "detail": {
      "why": "Hooks centralize setup/teardown; understanding their scopes prevents shared-state bugs.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "test.beforeAll(async () => { /* once per worker */ });\ntest.afterAll(async () => { /* once per worker */ });\ntest.beforeEach(async ({ page }) => { /* every test */ });\ntest.afterEach(async ({ page }, testInfo) => {\n  if (testInfo.status !== 'passed') await page.screenshot({ path: 'fail.png' });\n});"
    }
  },
  {
    "id": "s3-3",
    "section": "Test Runner",
    "subtopic": "3.1 Test Anatomy",
    "title": "describe / Annotations / Tags",
    "level": "basic",
    "why": "Group related tests, annotate intent, and tag for selective execution.",
    "summary": "Group related tests, annotate intent, and tag for selective execution.",
    "detail": {
      "why": "Group related tests, annotate intent, and tag for selective execution.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "test.describe('Checkout', () => {\n  test('happy path', { tag: ['@smoke', '@critical'] }, async ({ page }) => {});\n  test.skip('edge case', async () => {});\n  test.fixme('wip', async () => {});\n  test.slow();   // triples timeout\n});\ntest.run();"
    }
  },
  {
    "id": "s3-4",
    "section": "Test Runner",
    "subtopic": "3.1 Test Anatomy",
    "title": "Test Steps (test.step)",
    "level": "basic",
    "why": "Steps create readable, reportable sub-phases — invaluable for diagnostics.",
    "summary": "Steps create readable, reportable sub-phases — invaluable for diagnostics.",
    "detail": {
      "why": "Steps create readable, reportable sub-phases — invaluable for diagnostics.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "await test.step('login', async () => { /* … */ });\nawait test.step('add to cart', async () => { /* … */ });\nawait test.step('checkout', async () => { /* … */ });"
    }
  },
  {
    "id": "s3-5",
    "section": "Test Runner",
    "subtopic": "3.1 Test Anatomy",
    "title": "Parallelism & Sharding",
    "level": "inter",
    "why": "Horizontal scaling via workers + shards is how you keep a 10k-test suite under 10 minutes.",
    "summary": "Horizontal scaling via workers + shards is how you keep a 10k-test suite under 10 minutes.",
    "detail": {
      "why": "Horizontal scaling via workers + shards is how you keep a 10k-test suite under 10 minutes.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "// config\nworkers: process.env.CI ? 4 : undefined,\nfullyParallel: true,\n// CLI\nnpx playwright test --shard=1/4\nnpx playwright test --shard=2/4"
    }
  },
  {
    "id": "s3-6",
    "section": "Test Runner",
    "subtopic": "3.1 Test Anatomy",
    "title": "Retries & Flake Handling",
    "level": "inter",
    "why": "Smart retries balance signal vs noise — never mask real bugs.",
    "summary": "Smart retries balance signal vs noise — never mask real bugs.",
    "detail": {
      "why": "Smart retries balance signal vs noise — never mask real bugs.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "// config\nretries: process.env.CI ? 2 : 0,\n// per-test\ntest('flaky', { retry: 3 }, async ({ page }) => {});"
    }
  },
  {
    "id": "s3-7",
    "section": "Test Runner",
    "subtopic": "3.2 Fixtures",
    "title": "Built-in Fixtures",
    "level": "inter",
    "why": "Page, context, browser, request — the four you use 99% of the time.",
    "summary": "Page, context, browser, request — the four you use 99% of the time.",
    "detail": {
      "why": "Page, context, browser, request — the four you use 99% of the time.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "test('with request', async ({ page, request, context, browser }) => {\n  const res = await request.get('/api/me');\n  expect(res.status()).toBe(200);\n});"
    }
  },
  {
    "id": "s3-8",
    "section": "Test Runner",
    "subtopic": "3.2 Fixtures",
    "title": "Custom Fixtures",
    "level": "inter",
    "why": "Custom fixtures inject your page objects, auth state, DB handles — reuse across the suite.",
    "summary": "Custom fixtures inject your page objects, auth state, DB handles — reuse across the suite.",
    "detail": {
      "why": "Custom fixtures inject your page objects, auth state, DB handles — reuse across the suite.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "import { test as base } from '@playwright/test';\nimport { LoginPage } from '../pages/login.page';\ntype Fixtures = { loginPage: LoginPage };\nexport const test = base.extend<Fixtures>({\n  loginPage: async ({ page }, use) => {\n    await use(new LoginPage(page));\n  },\n});"
    }
  },
  {
    "id": "s3-9",
    "section": "Test Runner",
    "subtopic": "3.2 Fixtures",
    "title": "Worker-scoped Fixtures",
    "level": "inter",
    "why": "Share heavy resources (DB, server) across tests in a single worker without race conditions.",
    "summary": "Share heavy resources (DB, server) across tests in a single worker without race conditions.",
    "detail": {
      "why": "Share heavy resources (DB, server) across tests in a single worker without race conditions.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "export const test = base.extend({\n  apiContext: [async ({}, use) => {\n    const ctx = await request.newContext({ baseURL: 'https://api.dev' });\n    await use(ctx);\n    await ctx.dispose();\n  }, { scope: 'worker' }],\n});"
    }
  },
  {
    "id": "s3-10",
    "section": "Test Runner",
    "subtopic": "3.2 Fixtures",
    "title": "Auto-fixtures (mergeTests)",
    "level": "inter",
    "why": "Compose multiple fixture modules cleanly.",
    "summary": "Compose multiple fixture modules cleanly.",
    "detail": {
      "why": "Compose multiple fixture modules cleanly.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "import { test as auth } from './auth.fixture';\nimport { test as db   } from './db.fixture';\nexport const test = mergeTests(auth, db);"
    }
  },
  {
    "id": "s3-11",
    "section": "Test Runner",
    "subtopic": "3.3 Reporters & CI",
    "title": "HTML / List / Dot Reporters",
    "level": "inter",
    "why": "Different reporters serve different audiences: devs, managers, CI dashboards.",
    "summary": "Different reporters serve different audiences: devs, managers, CI dashboards.",
    "detail": {
      "why": "Different reporters serve different audiences: devs, managers, CI dashboards.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "reporter: [\n  ['list'],\n  ['html', { open: 'never', outputFolder: 'playwright-report' }],\n  ['junit', { outputFile: 'junit.xml' }],\n  ['github'],\n  ['allure-playwright'],\n];"
    }
  },
  {
    "id": "s3-12",
    "section": "Test Runner",
    "subtopic": "3.3 Reporters & CI",
    "title": "Custom Reporter",
    "level": "inter",
    "why": "Pipe results to Slack, dashboards, or in-house systems.",
    "summary": "Pipe results to Slack, dashboards, or in-house systems.",
    "detail": {
      "why": "Pipe results to Slack, dashboards, or in-house systems.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "class MyReporter {\n  onTestEnd(test, result) { console.log(test.title, result.status); }\n}\nmodule.exports = MyReporter;"
    }
  },
  {
    "id": "s3-13",
    "section": "Test Runner",
    "subtopic": "3.3 Reporters & CI",
    "title": "GitHub Actions / GitLab CI",
    "level": "inter",
    "why": "Official templates reduce pipeline setup time and add sharding + HTML reports.",
    "summary": "Official templates reduce pipeline setup time and add sharding + HTML reports.",
    "detail": {
      "why": "Official templates reduce pipeline setup time and add sharding + HTML reports.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "yaml",
      "code": "# .github/workflows/playwright.yml\nname: Playwright\non: [push, pull_request]\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with: { node-version: 20 }\n      - run: npm ci\n      - run: npx playwright install --with-deps\n      - run: npx playwright test --shard=${{ matrix.shard }}/4\n      - uses: actions/upload-artifact@v4\n        if: ${{ !cancelled() }}\n        with: { name: report, path: playwright-report/ }"
    }
  },
  {
    "id": "s3-14",
    "section": "Test Runner",
    "subtopic": "3.3 Reporters & CI",
    "title": "Trace Viewer & Screenshots on Failure",
    "level": "basic",
    "why": "Traces are the single best debugging tool — see every action, network call, and console log.",
    "summary": "Traces are the single best debugging tool — see every action, network call, and console log.",
    "detail": {
      "why": "Traces are the single best debugging tool — see every action, network call, and console log.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "bash",
      "code": "npx playwright show-trace test-results/.../trace.zip\n# Config:\nuse: { trace: 'on-first-retry' }"
    }
  },
  {
    "id": "s3-15",
    "section": "Test Runner",
    "subtopic": "3.1 Test Anatomy",
    "title": "Conditional & Parameterized Tests",
    "level": "inter",
    "why": "Without parameterization, every input needs a separate test file. With it, one spec covers all inputs and the report shows which one failed.",
    "detail": {
      "why": "Without parameterization, every input needs a separate test file. With it, one spec covers all inputs and the report shows which one failed.",
      "how": "Wrap a test in a for loop or use test.describe.each() for grouped parameterization.",
      "when": "For data-driven tests (multiple users, products, search terms)."
    },
    "snippet": {
      "lang": "ts",
      "code": "for (const user of [\"alice\", \"bob\", \"carol\"]) {\n  test(`login works for ${user}`, async ({ page }) => { /* ... */ });\n}"
    },
    "summary": "Without parameterization, every input needs a separate test file. With it, one spec covers all inputs and the report shows which one failed."
  },
  {
    "id": "s3-16",
    "section": "Test Runner",
    "subtopic": "3.2 Fixtures",
    "title": "Fixture Composition & Options",
    "level": "inter",
    "why": "Without options, every variation needs a new fixture. With options, one fixture serves all variants.",
    "detail": {
      "why": "Without options, every variation needs a new fixture. With options, one fixture serves all variants.",
      "how": "test.extend({ myFixture: [async ({}, use, info) => { ... }, { option: true }] }); use via test.use().",
      "when": "When a fixture needs one knob (URL, role, environment) that varies per test."
    },
    "snippet": {
      "lang": "ts",
      "code": "const test = base.extend({\n  env: [async ({}, use, info) => { await use(info.project.name); }, { scope: \"worker\" }],\n});"
    },
    "summary": "Without options, every variation needs a new fixture. With options, one fixture serves all variants."
  },
  {
    "id": "s3-17",
    "section": "Test Runner",
    "subtopic": "3.3 Reporters & CI",
    "title": "JUnit XML for Downstream Tools",
    "level": "inter",
    "why": "The JUnit format integrates Playwright with virtually any CI tool that consumes test results.",
    "detail": {
      "why": "The JUnit format integrates Playwright with virtually any CI tool that consumes test results.",
      "how": "reporter: [[junit, { outputFile: junit.xml }]] in config.",
      "when": "For Jenkins, GitLab, TestRail, and Xray integration."
    },
    "snippet": {
      "lang": "ts",
      "code": "reporter: [[\"junit\", { outputFile: \"junit.xml\" }]]"
    },
    "summary": "The JUnit format integrates Playwright with virtually any CI tool that consumes test results."
  },
  {
    "id": "s3-18",
    "section": "Test Runner",
    "subtopic": "3.3 Reporters & CI",
    "title": "Global Setup & Teardown",
    "level": "inter",
    "why": "Some setup is too expensive or cross-cutting for a fixture. Global setup runs exactly once and is the right home for it.",
    "detail": {
      "why": "Some setup is too expensive or cross-cutting for a fixture. Global setup runs exactly once and is the right home for it.",
      "how": "globalSetup and globalTeardown are paths to modules exporting an async function run before/after the suite.",
      "when": "For suite-wide setup that cannot live in a per-test fixture."
    },
    "snippet": {
      "lang": "ts",
      "code": "export default defineConfig({\n  globalSetup: require.resolve(\"./global-setup\"),\n  globalTeardown: require.resolve(\"./global-teardown\"),\n});"
    },
    "summary": "Some setup is too expensive or cross-cutting for a fixture. Global setup runs exactly once and is the right home for it."
  },
  {
    "id": "s3-19",
    "section": "Test Runner",
    "subtopic": "3.3 Reporters & CI",
    "title": "Snapshot Updates & Review",
    "level": "inter",
    "why": "Auto-updating in CI hides regressions. Human review of every visual change prevents silent regressions.",
    "detail": {
      "why": "Auto-updating in CI hides regressions. Human review of every visual change prevents silent regressions.",
      "how": "npx playwright test --update-snapshots locally; fail in CI and require human review.",
      "when": "After a deliberate UI change — review the diff, then --update-snapshots to commit the baseline."
    },
    "snippet": {
      "lang": "bash",
      "code": "npx playwright test --update-snapshots"
    },
    "summary": "Auto-updating in CI hides regressions. Human review of every visual change prevents silent regressions."
  },
  {
    "id": "s3-20",
    "section": "Test Runner",
    "subtopic": "3.1 Test Anatomy",
    "title": "Slow Tests & test.setTimeout",
    "level": "inter",
    "why": "Timeouts that exceed the global default are signals, not noise. Documenting them keeps the suite time budget honest.",
    "detail": {
      "why": "Timeouts that exceed the global default are signals, not noise. Documenting them keeps the suite time budget honest.",
      "how": "test.setTimeout(120_000) inside the test body, or pass { timeout: 120_000 } to test().",
      "when": "For known-slow scenarios: PDF generation, large data import, end-to-end payments."
    },
    "snippet": {
      "lang": "ts",
      "code": "test(\"imports 1M rows\", async ({ page }) => {\n  test.setTimeout(120_000);\n  await page.getByRole(\"button\", { name: \"Import\" }).click();\n});"
    },
    "summary": "Timeouts that exceed the global default are signals, not noise. Documenting them keeps the suite time budget honest."
  },
  {
    "id": "s3-15",
    "section": "Test Runner",
    "subtopic": "3.4 Execution control",
    "title": "Serial vs Parallel Mode",
    "level": "inter",
    "why": "Running tests in parallel speeds up CI execution, but dependent tests require explicit serial grouping to prevent race conditions.",
    "detail": {
      "why": "Running tests in parallel speeds up CI execution, but dependent tests require explicit serial grouping to prevent race conditions.",
      "how": "Use test.describe.configure({ mode: 'serial' }) inside a test group to run tests sequentially in one worker.",
      "when": "Use serial mode for multi-step workflow tests (e.g. Create Account -> Setup Profile -> Purchase Subscription) where state carries over."
    },
    "snippet": {
      "lang": "ts",
      "code": "test.describe.configure({ mode: 'serial' });\ntest('Step 1: Create item', async ({ page }) => { /* ... */ });\ntest('Step 2: Edit item', async ({ page }) => { /* ... */ });"
    }
  },
  {
    "id": "s3-16",
    "section": "Test Runner",
    "subtopic": "3.4 Execution control",
    "title": "Test Timeout Customization",
    "level": "inter",
    "why": "Flaky third-party services or slow API endpoints can trigger global timeout failures unless specific test scopes are granted adjusted timeouts.",
    "detail": {
      "why": "Flaky third-party services or slow API endpoints can trigger global timeout failures unless specific test scopes are granted adjusted timeouts.",
      "how": "Call test.setTimeout(60_000) inside a test block or pass timeout options to specific assertions.",
      "when": "Apply customized timeouts to heavy integration tests, video rendering checks, or complex report generation flows."
    },
    "snippet": {
      "lang": "ts",
      "code": "test('Long running export test', async ({ page }) => {\n  test.setTimeout(60000);\n  await page.getByRole('button', { name: 'Generate Report' }).click();\n});"
    }
  }
];

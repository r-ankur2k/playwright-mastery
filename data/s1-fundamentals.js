window.SECTION = [
  {
    "id": "s1-1",
    "section": "Fundamentals",
    "subtopic": "1.1 Introduction & Setup",
    "title": "What is Playwright?",
    "level": "basic",
    "why": "Playwright is a modern end-to-end testing framework by Microsoft that supports Chromium, Firefox, and WebKit through a single API. It enables reliable, fast browser automation.",
    "summary": "Playwright is a modern end-to-end testing framework by Microsoft that supports Chromium, Firefox, and WebKit through a single API. It enables reliable, fast browser automation.",
    "detail": {
      "why": "Playwright is a modern end-to-end testing framework by Microsoft that supports Chromium, Firefox, and WebKit through a single API. It enables reliable, fast browser automation.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Playwright = open-source Node.js library by Microsoft\n// Supports Chromium, Firefox, WebKit via ONE API\n// Capabilities: auto-wait, tracing, codegen, multi-tab, mobile emulation\nnpm i -D @playwright/test\nnpx playwright install"
    }
  },
  {
    "id": "s1-2",
    "section": "Fundamentals",
    "subtopic": "1.1 Introduction & Setup",
    "title": "Install Playwright (npm/yarn/pnpm)",
    "level": "basic",
    "why": "Correct installation ensures browsers, drivers, and the test runner are available locally and on CI.",
    "summary": "Correct installation ensures browsers, drivers, and the test runner are available locally and on CI.",
    "detail": {
      "why": "Correct installation ensures browsers, drivers, and the test runner are available locally and on CI.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "bash",
      "code": "# npm\nnpm init playwright@latest\n# yarn\nyarn create playwright\n# pnpm\npnpm create playwright"
    }
  },
  {
    "id": "s1-3",
    "section": "Fundamentals",
    "subtopic": "1.1 Introduction & Setup",
    "title": "Project Structure",
    "level": "basic",
    "why": "A clean layout (tests/, pages/, fixtures/, utils/) keeps the suite maintainable as it grows to thousands of tests.",
    "summary": "A clean layout (tests/, pages/, fixtures/, utils/) keeps the suite maintainable as it grows to thousands of tests.",
    "detail": {
      "why": "A clean layout (tests/, pages/, fixtures/, utils/) keeps the suite maintainable as it grows to thousands of tests.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "text",
      "code": "my-app/\n├─ tests/\n│  ├─ login.spec.ts\n│  └─ checkout.spec.ts\n├─ pages/           # Page Object Models\n├─ fixtures/        # Custom fixtures\n├─ utils/           # helpers\n├─ playwright.config.ts\n└─ package.json"
    }
  },
  {
    "id": "s1-4",
    "section": "Fundamentals",
    "subtopic": "1.1 Introduction & Setup",
    "title": "playwright.config.ts Essentials",
    "level": "basic",
    "why": "The config is the single source of truth for timeouts, baseURL, projects, reporters, and use options.",
    "summary": "The config is the single source of truth for timeouts, baseURL, projects, reporters, and use options.",
    "detail": {
      "why": "The config is the single source of truth for timeouts, baseURL, projects, reporters, and use options.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "import { defineConfig, devices } from '@playwright/test';\nexport default defineConfig({\n  testDir: './tests',\n  timeout: 30_000,\n  expect: { timeout: 5_000 },\n  fullyParallel: true,\n  retries: process.env.CI ? 2 : 0,\n  use: {\n    baseURL: 'https://myapp.dev',\n    trace: 'on-first-retry',\n    screenshot: 'only-on-failure',\n    video: 'retain-on-failure',\n  },\n  projects: [\n    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },\n    { name: 'firefox',  use: { ...devices['Desktop Firefox'] } },\n    { name: 'webkit',   use: { ...devices['Desktop Safari'] } },\n  ],\n  reporter: [['html'], ['junit', { outputFile: 'junit.xml' }]],\n});"
    }
  },
  {
    "id": "s1-5",
    "section": "Fundamentals",
    "subtopic": "1.1 Introduction & Setup",
    "title": "Running Tests (UI / Headed / Headless)",
    "level": "basic",
    "why": "Knowing the runner flags lets you debug locally and optimize CI runs.",
    "summary": "Knowing the runner flags lets you debug locally and optimize CI runs.",
    "detail": {
      "why": "Knowing the runner flags lets you debug locally and optimize CI runs.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "bash",
      "code": "npx playwright test                  # headless all\nnpx playwright test --ui             # UI mode (watch + trace)\nnpx playwright test --headed         # see the browser\nnpx playwright test --debug          # step through\nnpx playwright test login.spec.ts    # one file\nnpx playwright test -g \"checkout\"    # by title\nnpx playwright test --project=webkit\nnpx playwright test --workers=4"
    }
  },
  {
    "id": "s1-6",
    "section": "Fundamentals",
    "subtopic": "1.2 Core Browser API",
    "title": "Launching a Browser",
    "level": "basic",
    "why": "When you need full programmatic control outside the test runner, you use the raw browser API.",
    "summary": "When you need full programmatic control outside the test runner, you use the raw browser API.",
    "detail": {
      "why": "When you need full programmatic control outside the test runner, you use the raw browser API.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "import { chromium, firefox, webkit } from 'playwright';\nconst browser = await chromium.launch({ headless: true });\nconst ctx     = await browser.newContext();\nconst page    = await ctx.newPage();\nawait page.goto('https://example.com');\nawait browser.close();"
    }
  },
  {
    "id": "s1-7",
    "section": "Fundamentals",
    "subtopic": "1.2 Core Browser API",
    "title": "Browser Contexts (Isolation)",
    "level": "basic",
    "why": "Contexts are lightweight, isolated browser sessions — perfect for parallel, independent tests with no shared cookies or storage.",
    "summary": "Contexts are lightweight, isolated browser sessions — perfect for parallel, independent tests with no shared cookies or storage.",
    "detail": {
      "why": "Contexts are lightweight, isolated browser sessions — perfect for parallel, independent tests with no shared cookies or storage.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "// One browser, many contexts = many users\nconst ctxA = await browser.newContext({ storageState: 'userA.json' });\nconst ctxB = await browser.newContext({ storageState: 'userB.json' });\nconst adminPage = await ctxA.newPage();\nconst guestPage = await ctxB.newPage();"
    }
  },
  {
    "id": "s1-8",
    "section": "Fundamentals",
    "subtopic": "1.2 Core Browser API",
    "title": "Pages, Frames, and Tabs",
    "level": "basic",
    "why": "Multi-page apps (popups, OAuth flows) require understanding of page lifecycle and events.",
    "summary": "Multi-page apps (popups, OAuth flows) require understanding of page lifecycle and events.",
    "detail": {
      "why": "Multi-page apps (popups, OAuth flows) require understanding of page lifecycle and events.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "const [popup] = await Promise.all([\n  context.waitForEvent('page'),\n  page.click('text=Open in new tab'),\n]);\nawait popup.waitForLoadState();\nconst allPages = context.pages();"
    }
  },
  {
    "id": "s1-9",
    "section": "Fundamentals",
    "subtopic": "1.2 Core Browser API",
    "title": "Navigating: goto, reload, goBack",
    "level": "basic",
    "why": "Navigation is the most common starting point — understand waitUntil modes to avoid flakiness.",
    "summary": "Navigation is the most common starting point — understand waitUntil modes to avoid flakiness.",
    "detail": {
      "why": "Navigation is the most common starting point — understand waitUntil modes to avoid flakiness.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.goto('/dashboard', { waitUntil: 'networkidle' });\nawait page.goBack({ waitUntil: 'domcontentloaded' });\nawait page.goForward();\nawait page.reload({ waitUntil: 'load' });"
    }
  },
  {
    "id": "s1-10",
    "section": "Fundamentals",
    "subtopic": "1.2 Core Browser API",
    "title": "Closing & Cleanup",
    "level": "basic",
    "why": "Proper teardown prevents leaked processes and zombie browsers on CI.",
    "summary": "Proper teardown prevents leaked processes and zombie browsers on CI.",
    "detail": {
      "why": "Proper teardown prevents leaked processes and zombie browsers on CI.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "test.afterAll(async () => { await browser.close(); });\ntest.afterEach(async ({ page }) => { await page.close(); });"
    }
  },
  {
    "id": "s1-11",
    "section": "Fundamentals",
    "subtopic": "1.3 Selectors & Locators",
    "title": "CSS Selectors",
    "level": "basic",
    "why": "CSS selectors are fast, deterministic, and the recommended default for stable apps.",
    "summary": "CSS selectors are fast, deterministic, and the recommended default for stable apps.",
    "detail": {
      "why": "CSS selectors are fast, deterministic, and the recommended default for stable apps.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.locator('button.primary').click();\nawait page.locator('#submit').fill('text');\nawait page.locator('div.card > h2').first().textContent();"
    }
  },
  {
    "id": "s1-12",
    "section": "Fundamentals",
    "subtopic": "1.3 Selectors & Locators",
    "title": "Text Selectors",
    "level": "basic",
    "why": "Text selectors mirror user intent and survive many UI refactors.",
    "summary": "Text selectors mirror user intent and survive many UI refactors.",
    "detail": {
      "why": "Text selectors mirror user intent and survive many UI refactors.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.getByText('Sign in').click();\nawait page.getByText(/welcome/i).waitFor();"
    }
  },
  {
    "id": "s1-13",
    "section": "Fundamentals",
    "subtopic": "1.3 Selectors & Locators",
    "title": "Role-based Locators (getByRole)",
    "level": "basic",
    "why": "Role-based locators are accessible, semantic, and resilient — the most recommended modern approach.",
    "summary": "Role-based locators are accessible, semantic, and resilient — the most recommended modern approach.",
    "detail": {
      "why": "Role-based locators are accessible, semantic, and resilient — the most recommended modern approach.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.getByRole('button', { name: 'Submit' }).click();\nawait page.getByRole('link', { name: /learn more/i }).click();\nawait page.getByRole('textbox', { name: 'Email' }).fill('a@b.c');"
    }
  },
  {
    "id": "s1-14",
    "section": "Fundamentals",
    "subtopic": "1.3 Selectors & Locators",
    "title": "Label, Placeholder, Alt, Title",
    "level": "basic",
    "why": "These locators are accessible by design and align with WCAG testing practices.",
    "summary": "These locators are accessible by design and align with WCAG testing practices.",
    "detail": {
      "why": "These locators are accessible by design and align with WCAG testing practices.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.getByLabel('Password').fill('secret');\nawait page.getByPlaceholder('Search products').fill('shoes');\nawait page.getByAltText('Product photo').click();\nawait page.getByTitle('Close').click();"
    }
  },
  {
    "id": "s1-15",
    "section": "Fundamentals",
    "subtopic": "1.3 Selectors & Locators",
    "title": "Test IDs (data-testid)",
    "level": "basic",
    "why": "Test IDs are the most stable selector when you can edit the app — they decouple tests from styles.",
    "summary": "Test IDs are the most stable selector when you can edit the app — they decouple tests from styles.",
    "detail": {
      "why": "Test IDs are the most stable selector when you can edit the app — they decouple tests from styles.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "// HTML: <button data-testid=\"checkout\">Pay</button>\nawait page.getByTestId('checkout').click();"
    }
  },
  {
    "id": "s1-16",
    "section": "Fundamentals",
    "subtopic": "1.3 Selectors & Locators",
    "title": "XPath & Chaining",
    "level": "basic",
    "why": "XPath handles complex DOM traversal; chaining creates precise compound locators.",
    "summary": "XPath handles complex DOM traversal; chaining creates precise compound locators.",
    "detail": {
      "why": "XPath handles complex DOM traversal; chaining creates precise compound locators.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.locator('xpath=//tr[td[text()=\"Active\"]]/td[2]').click();\nawait page.locator('article').filter({ hasText: 'Premium' })\n  .getByRole('button', { name: 'Buy' }).click();"
    }
  },
  {
    "id": "s1-17",
    "section": "Fundamentals",
    "subtopic": "1.3 Selectors & Locators",
    "title": "Locator Strictness",
    "level": "basic",
    "why": "Playwright's strict mode prevents silent multi-match bugs.",
    "summary": "Playwright's strict mode prevents silent multi-match bugs.",
    "detail": {
      "why": "Playwright's strict mode prevents silent multi-match bugs.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Throws if more than one match\nawait page.getByRole('button', { name: 'Save' }).click();\n// Force non-strict:\nawait page.getByRole('button', { name: 'Save' }).first().click();"
    }
  },
  {
    "id": "s1-18",
    "section": "Fundamentals",
    "subtopic": "1.4 Auto-Wait & Assertions",
    "title": "Auto-Wait Built In",
    "level": "basic",
    "why": "Playwright waits for elements to be visible, enabled, stable, and receive events — eliminating 90% of flake.",
    "summary": "Playwright waits for elements to be visible, enabled, stable, and receive events — eliminating 90% of flake.",
    "detail": {
      "why": "Playwright waits for elements to be visible, enabled, stable, and receive events — eliminating 90% of flake.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.locator('#btn').click(); // auto-waits up to 30s"
    }
  },
  {
    "id": "s1-19",
    "section": "Fundamentals",
    "subtopic": "1.4 Auto-Wait & Assertions",
    "title": "expect() Auto-Retrying Assertions",
    "level": "basic",
    "why": "`expect` retries until the condition holds or times out — the heart of flake-free tests.",
    "summary": "`expect` retries until the condition holds or times out — the heart of flake-free tests.",
    "detail": {
      "why": "`expect` retries until the condition holds or times out — the heart of flake-free tests.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "import { test, expect } from '@playwright/test';\nawait expect(page.getByText('Success')).toBeVisible();\nawait expect(page).toHaveURL(/dashboard/);\nawait expect(page.locator('h1')).toHaveText('Welcome');"
    }
  },
  {
    "id": "s1-20",
    "section": "Fundamentals",
    "subtopic": "1.4 Auto-Wait & Assertions",
    "title": "Common Assertions",
    "level": "basic",
    "why": "A library of human-readable assertions replaces long wait+assert blocks.",
    "summary": "A library of human-readable assertions replaces long wait+assert blocks.",
    "detail": {
      "why": "A library of human-readable assertions replaces long wait+assert blocks.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "await expect(locator).toBeVisible();\nawait expect(locator).toBeHidden();\nawait expect(locator).toHaveText('Hello');\nawait expect(locator).toContainText('ell');\nawait expect(locator).toHaveValue('abc');\nawait expect(locator).toHaveAttribute('href', /pricing/);\nawait expect(locator).toHaveClass(/active/);\nawait expect(locator).toBeEnabled();\nawait expect(locator).toBeChecked();\nawait expect(page).toHaveTitle(/My App/);"
    }
  },
  {
    "id": "s1-21",
    "section": "Fundamentals",
    "subtopic": "1.4 Auto-Wait & Assertions",
    "title": "Negative Assertions",
    "level": "basic",
    "why": "Use negated matchers with care — they fail fast without auto-retry.",
    "summary": "Use negated matchers with care — they fail fast without auto-retry.",
    "detail": {
      "why": "Use negated matchers with care — they fail fast without auto-retry.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "await expect(locator).not.toBeVisible();\nawait expect(page).not.toHaveURL(/error/);"
    }
  },
  {
    "id": "s1-22",
    "section": "Fundamentals",
    "subtopic": "1.4 Auto-Wait & Assertions",
    "title": "Custom Timeouts",
    "level": "basic",
    "why": "Different operations need different wait windows — know how to override globally and locally.",
    "summary": "Different operations need different wait windows — know how to override globally and locally.",
    "detail": {
      "why": "Different operations need different wait windows — know how to override globally and locally.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "test.setTimeout(60_000);\nawait expect(locator).toBeVisible({ timeout: 10_000 });\nawait page.locator('#slow').click({ timeout: 15_000 });"
    }
  },
  {
    "id": "s1-23",
    "section": "Fundamentals",
    "subtopic": "1.1 Introduction & Setup",
    "title": "Browser & Driver Architecture",
    "level": "inter",
    "why": "Knowing this explains why multi-tab, file download, and network interception work without extra configuration.",
    "detail": {
      "why": "Knowing this explains why multi-tab, file download, and network interception work without extra configuration.",
      "how": "Playwright launches a browser process and communicates via WebSocket + CDP. Firefox and WebKit use their own equivalent protocols.",
      "when": "When understanding why Playwright is faster and more capable than Selenium-based tools."
    },
    "snippet": {
      "lang": "text",
      "code": "Playwright test\n  |  WebSocket (CDP)\n  |  Browser process (Chromium/Firefox/WebKit)"
    },
    "summary": "Knowing this explains why multi-tab, file download, and network interception work without extra configuration."
  },
  {
    "id": "s1-24",
    "section": "Fundamentals",
    "subtopic": "1.2 Core Browser API",
    "title": "Browser Lifecycle Events",
    "level": "inter",
    "why": "Without event hooks, you cannot detect silent failures or implement cross-cutting concerns like trace annotation.",
    "detail": {
      "why": "Without event hooks, you cannot detect silent failures or implement cross-cutting concerns like trace annotation.",
      "how": "Subscribe: browser.on(disconnected), page.on(crash), context.on(page).",
      "when": "For logging, monitoring, or reacting to new pages, crashes, or context disconnection."
    },
    "snippet": {
      "lang": "ts",
      "code": "browser.on(\"disconnected\", () => console.error(\"Browser crashed\"));\npage.on(\"crash\", () => test.fail(\"Page crashed\"));\ncontext.on(\"page\", p => console.log(\"New tab:\", p.url()));"
    },
    "summary": "Without event hooks, you cannot detect silent failures or implement cross-cutting concerns like trace annotation."
  },
  {
    "id": "s1-25",
    "section": "Fundamentals",
    "subtopic": "1.3 Selectors & Locators",
    "title": "Locator Composition Patterns",
    "level": "inter",
    "why": "A long CSS selector is fragile. Chained locators read like English and each piece is independently testable.",
    "detail": {
      "why": "A long CSS selector is fragile. Chained locators read like English and each piece is independently testable.",
      "how": "Chain .filter(), .locator(), .nth() from a scope locator. Each step narrows the search space.",
      "when": "For lists, tables, modals, and any repeated UI component."
    },
    "snippet": {
      "lang": "ts",
      "code": "const row = page.getByRole(\"row\").filter({ hasText: \"VIP\" });\nconst btn = row.getByRole(\"button\", { name: \"Approve\" });\nawait btn.click();"
    },
    "summary": "A long CSS selector is fragile. Chained locators read like English and each piece is independently testable."
  },
  {
    "id": "s1-26",
    "section": "Fundamentals",
    "subtopic": "1.4 Auto-Wait & Assertions",
    "title": "Web-First Assertions",
    "level": "inter",
    "why": "One-shot JS checks evaluate once; if the UI is still rendering, the test fails. Web-first assertions match user-perceived readiness.",
    "detail": {
      "why": "One-shot JS checks evaluate once; if the UI is still rendering, the test fails. Web-first assertions match user-perceived readiness.",
      "how": "expect(locator).toBeVisible() retries until the element is visible. For JS state, use expect.poll().",
      "when": "In every test assertion — prefer toBeVisible/toHaveText over JS value checks."
    },
    "snippet": {
      "lang": "ts",
      "code": "await expect(page.getByRole(\"status\")).toHaveText(\"Saved\");\nconst val = await page.evaluate(() => window.count);\nexpect(val).toBe(42);"
    },
    "summary": "One-shot JS checks evaluate once; if the UI is still rendering, the test fails. Web-first assertions match user-perceived readiness."
  },
  {
    "id": "s1-27",
    "section": "Fundamentals",
    "subtopic": "1.1 Introduction & Setup",
    "title": "Test Environment Variables",
    "level": "basic",
    "why": "Hardcoded URLs only work in one environment. Env-driven config makes the same suite portable and prevents secrets from leaking to git.",
    "detail": {
      "why": "Hardcoded URLs only work in one environment. Env-driven config makes the same suite portable and prevents secrets from leaking to git.",
      "how": "Read process.env in playwright.config.ts; pass to baseURL, projects, or custom fixtures.",
      "when": "Anytime tests need a base URL, credentials, or a feature toggle."
    },
    "snippet": {
      "lang": "ts",
      "code": "export default defineConfig({\n  use: { baseURL: process.env.BASE_URL ?? \"http://localhost:3000\" },\n});"
    },
    "summary": "Hardcoded URLs only work in one environment. Env-driven config makes the same suite portable and prevents secrets from leaking to git."
  },
  {
    "id": "s1-23",
    "section": "Fundamentals",
    "subtopic": "1.5 Locator chaining",
    "title": "Locator Chaining & Filtering",
    "level": "basic",
    "why": "Combining locators narrows scope precisely without relying on fragile XPath or complex CSS selectors, reducing test breakage when DOM structure changes.",
    "detail": {
      "why": "Combining locators narrows scope precisely without relying on fragile XPath or complex CSS selectors, reducing test breakage when DOM structure changes.",
      "how": "Chain locator methods like page.getByRole('listitem').filter({ hasText: 'Product 1' }).getByRole('button') to target sub-elements deterministically.",
      "when": "Use locator chaining in complex dynamic UIs such as nested tables, cards, dashboard widgets, and custom drop-down menus."
    },
    "snippet": {
      "lang": "ts",
      "code": "const card = page.getByRole('article').filter({ hasText: 'Playwright Pro' });\nawait card.getByRole('button', { name: 'Subscribe' }).click();"
    }
  },
  {
    "id": "s1-24",
    "section": "Fundamentals",
    "subtopic": "1.5 Locator chaining",
    "title": "Exact Text Matching vs Regex",
    "level": "basic",
    "why": "Loose string matching can accidentally select unintended elements if partial labels overlap across the page layout.",
    "detail": {
      "why": "Loose string matching can accidentally select unintended elements if partial labels overlap across the page layout.",
      "how": "Pass { exact: true } to getByText or use regex literals /exact string$/i to enforce strict boundary matching.",
      "when": "Apply exact matching when targeting buttons or links with common substrings like 'Save' vs 'Save as Draft'."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.getByRole('button', { name: 'Submit', exact: true }).click();\nawait page.getByText(/^Save$/, { exact: true }).click();"
    }
  },
  {
    "id": "s1-25",
    "section": "Fundamentals",
    "subtopic": "1.5 Locator chaining",
    "title": "Handling Frame & iFrame Locators",
    "level": "basic",
    "why": "Frames introduce separate DOM contexts. Standard page locators cannot access elements embedded inside iframe boundaries.",
    "detail": {
      "why": "Frames introduce separate DOM contexts. Standard page locators cannot access elements embedded inside iframe boundaries.",
      "how": "Use page.frameLocator('iframe#payment-frame') to create a scope, then chain standard locators inside it seamlessly.",
      "when": "Essential when testing embedded payment gateways (Stripe, PayPal), OAuth logins, or third-party embedded widgets."
    },
    "snippet": {
      "lang": "ts",
      "code": "const frame = page.frameLocator('iframe[name=\"stripe-card\"]');\nawait frame.getByPlaceholder('Card number').fill('4242424242424242');"
    }
  },
  {
    "id": "s1-26",
    "section": "Fundamentals",
    "subtopic": "1.6 Assertions",
    "title": "Soft Assertions (expect.soft)",
    "level": "inter",
    "why": "Standard assertions abort test execution on first failure, preventing execution of downstream checks in long validation flows.",
    "detail": {
      "why": "Standard assertions abort test execution on first failure, preventing execution of downstream checks in long validation flows.",
      "how": "Call await expect.soft(locator).toBeVisible() instead of standard expect. Failures are recorded, and the test continues running to collect all errors.",
      "when": "Ideal for bulk form field validation, multi-tab metadata checks, and dashboard summary verifications where gathering all failures in one run saves debugging time."
    },
    "snippet": {
      "lang": "ts",
      "code": "await expect.soft(page.getByTestId('user-name')).toHaveText('Alice');\nawait expect.soft(page.getByTestId('user-role')).toHaveText('Admin');"
    }
  },
  {
    "id": "s1-27",
    "section": "Fundamentals",
    "subtopic": "1.6 Assertions",
    "title": "Custom Expect Message Annotations",
    "level": "inter",
    "why": "Default assertion error messages can be cryptic when debugging CI pipeline logs without trace viewer access.",
    "detail": {
      "why": "Default assertion error messages can be cryptic when debugging CI pipeline logs without trace viewer access.",
      "how": "Pass a custom error message string as the second argument to expect(locator, 'Custom error message').toBeVisible().",
      "when": "Use in business-critical tests so CI failure reports directly state the domain requirement that failed."
    },
    "snippet": {
      "lang": "ts",
      "code": "await expect(page.getByRole('heading'), 'Dashboard title should display logged in user name').toContainText('Welcome, John');"
    }
  }
];

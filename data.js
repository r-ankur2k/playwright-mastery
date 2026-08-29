/* =========================================================
   Playwright Mastery — Complete Topic Tree
   Levels: basic | inter | adv | expert
   Total Topics: 463
   ========================================================= */

const TOPICS = [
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
    "id": "s2-1",
    "section": "Interactions",
    "subtopic": "2.1 Mouse & Keyboard",
    "title": "Click Variations",
    "level": "basic",
    "why": "Choose the right click for the right situation — vanilla, double, right, programmatic, force.",
    "summary": "Choose the right click for the right situation — vanilla, double, right, programmatic, force.",
    "detail": {
      "why": "Choose the right click for the right situation — vanilla, double, right, programmatic, force.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.getByRole('button').click();\nawait page.locator('img').dblclick();\nawait page.locator('img').click({ button: 'right' });\nawait page.locator('div').click({ position: { x: 10, y: 20 } });\nawait page.locator('div').click({ force: true }); // skip actionability"
    }
  },
  {
    "id": "s2-2",
    "section": "Interactions",
    "subtopic": "2.1 Mouse & Keyboard",
    "title": "Hover & Focus",
    "level": "basic",
    "why": "Hovering reveals tooltips, dropdowns, and menu structures common in modern UIs.",
    "summary": "Hovering reveals tooltips, dropdowns, and menu structures common in modern UIs.",
    "detail": {
      "why": "Hovering reveals tooltips, dropdowns, and menu structures common in modern UIs.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.getByRole('button', { name: 'Menu' }).hover();\nawait page.locator('input').focus();\nawait page.locator('input').blur();"
    }
  },
  {
    "id": "s2-3",
    "section": "Interactions",
    "subtopic": "2.1 Mouse & Keyboard",
    "title": "Drag & Drop",
    "level": "basic",
    "why": "HTML5 drag-and-drop can be tricky; Playwright offers both semantic and manual drag methods.",
    "summary": "HTML5 drag-and-drop can be tricky; Playwright offers both semantic and manual drag methods.",
    "detail": {
      "why": "HTML5 drag-and-drop can be tricky; Playwright offers both semantic and manual drag methods.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Semantic\nawait source.dragTo(target);\n// Manual low-level\nawait source.hover();\nawait page.mouse.down();\nawait target.hover();\nawait page.mouse.up();"
    }
  },
  {
    "id": "s2-4",
    "section": "Interactions",
    "subtopic": "2.1 Mouse & Keyboard",
    "title": "Keyboard Input",
    "level": "basic",
    "why": "Compose realistic typing patterns and shortcut key combinations.",
    "summary": "Compose realistic typing patterns and shortcut key combinations.",
    "detail": {
      "why": "Compose realistic typing patterns and shortcut key combinations.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.keyboard.type('Hello, World!');\nawait page.keyboard.press('Enter');\nawait page.keyboard.press('Control+A');\nawait page.keyboard.press('Control+Shift+P');\nawait page.keyboard.insertText('pasted text');"
    }
  },
  {
    "id": "s2-5",
    "section": "Interactions",
    "subtopic": "2.1 Mouse & Keyboard",
    "title": "Holding & Releasing Keys",
    "level": "inter",
    "why": "Useful for multi-key shortcuts in canvas-based apps and IDEs.",
    "summary": "Useful for multi-key shortcuts in canvas-based apps and IDEs.",
    "detail": {
      "why": "Useful for multi-key shortcuts in canvas-based apps and IDEs.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.keyboard.down('Shift');\nfor (let i=0;i<5;i++) await page.keyboard.press('ArrowDown');\nawait page.keyboard.up('Shift');"
    }
  },
  {
    "id": "s2-6",
    "section": "Interactions",
    "subtopic": "2.2 Form Controls",
    "title": "Text Inputs & Textareas",
    "level": "basic",
    "why": "Forms are the entry point of almost every app — mastering them is non-negotiable.",
    "summary": "Forms are the entry point of almost every app — mastering them is non-negotiable.",
    "detail": {
      "why": "Forms are the entry point of almost every app — mastering them is non-negotiable.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.getByLabel('Email').fill('a@b.c');\nawait page.getByLabel('Bio').fill('Long text here…');"
    }
  },
  {
    "id": "s2-7",
    "section": "Interactions",
    "subtopic": "2.2 Form Controls",
    "title": "Checkboxes & Radio Buttons",
    "level": "basic",
    "why": "Boolean and exclusive selections are everywhere — tests must set and assert state correctly.",
    "summary": "Boolean and exclusive selections are everywhere — tests must set and assert state correctly.",
    "detail": {
      "why": "Boolean and exclusive selections are everywhere — tests must set and assert state correctly.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.getByLabel('I agree').check();\nawait page.getByLabel('Visa').check();\nawait expect(page.getByLabel('I agree')).toBeChecked();"
    }
  },
  {
    "id": "s2-8",
    "section": "Interactions",
    "subtopic": "2.2 Form Controls",
    "title": "Select Dropdowns",
    "level": "basic",
    "why": "Both native and custom selects must be exercised; Playwright handles both.",
    "summary": "Both native and custom selects must be exercised; Playwright handles both.",
    "detail": {
      "why": "Both native and custom selects must be exercised; Playwright handles both.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.getByLabel('Country').selectOption('IN');\nawait page.getByLabel('Country').selectOption({ label: 'India' });\nawait page.getByLabel('Country').selectOption({ index: 2 });"
    }
  },
  {
    "id": "s2-9",
    "section": "Interactions",
    "subtopic": "2.2 Form Controls",
    "title": "Multi-Select",
    "level": "basic",
    "why": "Multi-selects return arrays — test both add and remove flows.",
    "summary": "Multi-selects return arrays — test both add and remove flows.",
    "detail": {
      "why": "Multi-selects return arrays — test both add and remove flows.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.getByLabel('Tags').selectOption(['js','ts','py']);"
    }
  },
  {
    "id": "s2-10",
    "section": "Interactions",
    "subtopic": "2.2 Form Controls",
    "title": "File Upload (input)",
    "level": "basic",
    "why": "Uploads are critical for profile, KYC, and report features.",
    "summary": "Uploads are critical for profile, KYC, and report features.",
    "detail": {
      "why": "Uploads are critical for profile, KYC, and report features.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.getByLabel('Avatar').setInputFiles('photo.png');\nawait page.getByLabel('Avatar').setInputFiles([\n  { name: 'a.png', mimeType: 'image/png', buffer: Buffer.from('…') },\n]);"
    }
  },
  {
    "id": "s2-11",
    "section": "Interactions",
    "subtopic": "2.2 Form Controls",
    "title": "Date / Time Pickers",
    "level": "inter",
    "why": "Custom pickers require careful typing; native ones work via fill.",
    "summary": "Custom pickers require careful typing; native ones work via fill.",
    "detail": {
      "why": "Custom pickers require careful typing; native ones work via fill.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.getByLabel('DOB').fill('1990-01-15');\nawait page.locator('input[type=date]').fill('2026-08-29');\n// Custom picker: click cells\nawait page.getByRole('button', { name: '29', exact: true }).click();"
    }
  },
  {
    "id": "s2-12",
    "section": "Interactions",
    "subtopic": "2.2 Form Controls",
    "title": "Color Picker, Range, Hidden Inputs",
    "level": "inter",
    "why": "Specialized inputs need direct value setting.",
    "summary": "Specialized inputs need direct value setting.",
    "detail": {
      "why": "Specialized inputs need direct value setting.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.locator('input[type=color]').fill('#3366ff');\nawait page.locator('input[type=range]').fill('42');\nawait page.locator('input[type=hidden]').inputValue();"
    }
  },
  {
    "id": "s2-13",
    "section": "Interactions",
    "subtopic": "2.3 Advanced Inputs",
    "title": "Rich Text Editors (contenteditable)",
    "level": "inter",
    "why": "Editors like TipTap, Slate, and Quill need text-replacement techniques.",
    "summary": "Editors like TipTap, Slate, and Quill need text-replacement techniques.",
    "detail": {
      "why": "Editors like TipTap, Slate, and Quill need text-replacement techniques.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "await editor.click();\nawait page.keyboard.press('Control+A');\nawait page.keyboard.type('New content');\n// Slate / ProseMirror\nawait editor.evaluate(el => el.innerHTML = '<p>Reset</p>');"
    }
  },
  {
    "id": "s2-14",
    "section": "Interactions",
    "subtopic": "2.3 Advanced Inputs",
    "title": "Shadow DOM",
    "level": "inter",
    "why": "Web components hide markup in shadow roots; Playwright pierces them by default with CSS.",
    "summary": "Web components hide markup in shadow roots; Playwright pierces them by default with CSS.",
    "detail": {
      "why": "Web components hide markup in shadow roots; Playwright pierces them by default with CSS.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Piercing by default\nawait page.locator('my-component >> button').click();\n// Explicit\nconst handle = await page.locator('my-component').elementHandle();\nconst inner  = await handle.evaluateHandle(el => el.shadowRoot.querySelector('input'));"
    }
  },
  {
    "id": "s2-15",
    "section": "Interactions",
    "subtopic": "2.3 Advanced Inputs",
    "title": "iframes",
    "level": "inter",
    "why": "Payment gateways, video players, and 3rd-party widgets often live in iframes.",
    "summary": "Payment gateways, video players, and 3rd-party widgets often live in iframes.",
    "detail": {
      "why": "Payment gateways, video players, and 3rd-party widgets often live in iframes.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "const frame = page.frameLocator('#payment-iframe');\nawait frame.getByLabel('Card number').fill('4242 4242 4242 4242');\n// Multiple frames\nconst frames = page.frames();"
    }
  },
  {
    "id": "s2-16",
    "section": "Interactions",
    "subtopic": "2.3 Advanced Inputs",
    "title": "Clipboard & Paste",
    "level": "inter",
    "why": "Modern apps use the Clipboard API — grant permissions and trigger via the keyboard.",
    "summary": "Modern apps use the Clipboard API — grant permissions and trigger via the keyboard.",
    "detail": {
      "why": "Modern apps use the Clipboard API — grant permissions and trigger via the keyboard.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "await context.grantPermissions(['clipboard-read','clipboard-write']);\nawait page.evaluate(() => navigator.clipboard.writeText('hello'));\nawait page.keyboard.press('Control+V');"
    }
  },
  {
    "id": "s2-17",
    "section": "Interactions",
    "subtopic": "2.3 Advanced Inputs",
    "title": "Geolocation",
    "level": "inter",
    "why": "Map, delivery, and travel apps depend on geo-aware tests.",
    "summary": "Map, delivery, and travel apps depend on geo-aware tests.",
    "detail": {
      "why": "Map, delivery, and travel apps depend on geo-aware tests.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "await context.grantPermissions(['geolocation']);\nawait context.setGeolocation({ latitude: 12.97, longitude: 77.59 });\nawait page.goto('/stores');\nawait context.setGeolocation(null);"
    }
  },
  {
    "id": "s2-18",
    "section": "Interactions",
    "subtopic": "2.3 Advanced Inputs",
    "title": "Permissions, Locale & Timezone",
    "level": "inter",
    "why": "Realistic context setup is the difference between CI-green and production-broken.",
    "summary": "Realistic context setup is the difference between CI-green and production-broken.",
    "detail": {
      "why": "Realistic context setup is the difference between CI-green and production-broken.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "await context.grantPermissions(['camera','microphone','notifications']);\nawait context = await browser.newContext({\n  locale: 'fr-FR', timezoneId: 'Europe/Paris', colorScheme: 'dark',\n});"
    }
  },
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
    "id": "s4-1",
    "section": "Architecture",
    "subtopic": "4.1 Page Object Model",
    "title": "Why POM",
    "level": "basic",
    "why": "POM isolates test logic from UI details, slashing maintenance when the UI changes.",
    "summary": "POM isolates test logic from UI details, slashing maintenance when the UI changes.",
    "detail": {
      "why": "POM isolates test logic from UI details, slashing maintenance when the UI changes.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "text",
      "code": "Tests speak in actions: loginPage.login(user)\nnot in selectors: page.locator('#email').fill(...)\n→ One change in the locator ripples to one file."
    }
  },
  {
    "id": "s4-2",
    "section": "Architecture",
    "subtopic": "4.1 Page Object Model",
    "title": "POM Class",
    "level": "basic",
    "why": "Encapsulate selectors + actions in a single class per page.",
    "summary": "Encapsulate selectors + actions in a single class per page.",
    "detail": {
      "why": "Encapsulate selectors + actions in a single class per page.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "export class LoginPage {\n  constructor(private page: Page) {}\n  email = () => this.page.getByLabel('Email');\n  pass  = () => this.page.getByLabel('Password');\n  async login(email: string, pass: string) {\n    await this.email().fill(email);\n    await this.pass().fill(pass);\n    await this.page.getByRole('button', { name: 'Sign in' }).click();\n  }\n}"
    }
  },
  {
    "id": "s4-3",
    "section": "Architecture",
    "subtopic": "4.1 Page Object Model",
    "title": "Component Objects",
    "level": "inter",
    "why": "Reusable UI parts (header, modal, table) become their own objects composed by page objects.",
    "summary": "Reusable UI parts (header, modal, table) become their own objects composed by page objects.",
    "detail": {
      "why": "Reusable UI parts (header, modal, table) become their own objects composed by page objects.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "export class Header {\n  constructor(private page: Page) {}\n  cart = () => this.page.getByTestId('cart-count');\n  async openMenu() { await this.page.getByRole('button', { name: 'Menu' }).click(); }\n}"
    }
  },
  {
    "id": "s4-4",
    "section": "Architecture",
    "subtopic": "4.1 Page Object Model",
    "title": "Page Manager Pattern",
    "level": "inter",
    "why": "One entry point gives tests all pages — no need to construct them inline.",
    "summary": "One entry point gives tests all pages — no need to construct them inline.",
    "detail": {
      "why": "One entry point gives tests all pages — no need to construct them inline.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "export class PageManager {\n  constructor(private page: Page) {}\n  onLogin() { return new LoginPage(this.page); }\n  onDashboard() { return new DashboardPage(this.page); }\n}"
    }
  },
  {
    "id": "s4-5",
    "section": "Architecture",
    "subtopic": "4.1 Page Object Model",
    "title": "App Actions Pattern",
    "level": "adv",
    "why": "For complex flows, expose domain actions (like 'createUser') that the test calls — minimal grammar, maximum reuse.",
    "summary": "For complex flows, expose domain actions (like 'createUser') that the test calls — minimal grammar, maximum reuse.",
    "detail": {
      "why": "For complex flows, expose domain actions (like 'createUser') that the test calls — minimal grammar, maximum reuse.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "test('user can checkout', async ({ pm }) => {\n  await pm.onLogin().login('admin', 'admin123');\n  await pm.onDashboard().addProductToCart('SKU-001');\n  await pm.onCart().checkoutWithCard('4242 4242 4242 4242');\n});"
    }
  },
  {
    "id": "s4-6",
    "section": "Architecture",
    "subtopic": "4.2 Project Patterns",
    "title": "Monorepo Layout",
    "level": "inter",
    "why": "Reusable test libraries live in a shared package; apps consume them.",
    "summary": "Reusable test libraries live in a shared package; apps consume them.",
    "detail": {
      "why": "Reusable test libraries live in a shared package; apps consume them.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "text",
      "code": "packages/\n├─ web-e2e/        # tests + POMs + fixtures\n└─ web-app/        # the app under test\nplaywright.config.ts at root"
    }
  },
  {
    "id": "s4-7",
    "section": "Architecture",
    "subtopic": "4.2 Project Patterns",
    "title": "Test Data Builders",
    "level": "inter",
    "why": "Builders keep test data readable and per-field customizable.",
    "summary": "Builders keep test data readable and per-field customizable.",
    "detail": {
      "why": "Builders keep test data readable and per-field customizable.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "const user = aUser().withEmail('a@b.c').withRole('admin').build();"
    }
  },
  {
    "id": "s4-8",
    "section": "Architecture",
    "subtopic": "4.2 Project Patterns",
    "title": "API + UI Hybrid",
    "level": "adv",
    "why": "Use the API to set up state, UI to verify the user-facing flow — speed + realism.",
    "summary": "Use the API to set up state, UI to verify the user-facing flow — speed + realism.",
    "detail": {
      "why": "Use the API to set up state, UI to verify the user-facing flow — speed + realism.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "test('shows order', async ({ page, request }) => {\n  const { token } = await (await request.post('/api/login', { data: creds })).json();\n  await page.goto('/orders');\n  await expect(page.getByTestId('order-list')).toBeVisible();\n});"
    }
  },
  {
    "id": "s4-9",
    "section": "Architecture",
    "subtopic": "4.2 Project Patterns",
    "title": "Database Seeding",
    "level": "adv",
    "why": "Stable, deterministic data is the foundation of reliable end-to-end tests.",
    "summary": "Stable, deterministic data is the foundation of reliable end-to-end tests.",
    "detail": {
      "why": "Stable, deterministic data is the foundation of reliable end-to-end tests.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "test.beforeEach(async ({ db }) => {\n  await db.reset();\n  await db.seed('users', [{ id: 1, email: 'a@b.c' }]);\n});"
    }
  },
  {
    "id": "s4-10",
    "section": "Architecture",
    "subtopic": "4.2 Project Patterns",
    "title": "Service Abstraction",
    "level": "adv",
    "why": "Hide 3rd-party systems (Stripe, Twilio) behind an interface; tests stub them.",
    "summary": "Hide 3rd-party systems (Stripe, Twilio) behind an interface; tests stub them.",
    "detail": {
      "why": "Hide 3rd-party systems (Stripe, Twilio) behind an interface; tests stub them.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "const stripe = new FakeStripe();\nstripe.on('charge', () => ({ id: 'ch_test', status: 'succeeded' }));\npage.context().route('**/api.stripe.com/**', route => route.fulfill({\n  status: 200, body: JSON.stringify(stripe.respond(route.request())),\n}));"
    }
  },
  {
    "id": "s5-1",
    "section": "Network & API",
    "subtopic": "5.1 request fixture",
    "title": "APIRequestContext",
    "level": "inter",
    "why": "The request fixture makes Playwright a full API client — perfect for hybrid tests.",
    "summary": "The request fixture makes Playwright a full API client — perfect for hybrid tests.",
    "detail": {
      "why": "The request fixture makes Playwright a full API client — perfect for hybrid tests.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "const ctx = await request.newContext({ baseURL: 'https://api.dev' });\nconst res = await ctx.get('/users/1');\nexpect(res.status()).toBe(200);\nexpect(await res.json()).toMatchObject({ id: 1 });"
    }
  },
  {
    "id": "s5-2",
    "section": "Network & API",
    "subtopic": "5.1 request fixture",
    "title": "Auth via request",
    "level": "inter",
    "why": "Issue tokens via API and inject into the browser context for blazing fast setup.",
    "summary": "Issue tokens via API and inject into the browser context for blazing fast setup.",
    "detail": {
      "why": "Issue tokens via API and inject into the browser context for blazing fast setup.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "const res = await request.post('/api/login', { data: { email, pass } });\nconst { token } = await res.json();\nawait context.addCookies([{ name: 'jwt', value: token, domain: 'myapp.dev', path: '/' }]);"
    }
  },
  {
    "id": "s5-3",
    "section": "Network & API",
    "subtopic": "5.1 request fixture",
    "title": "Storage State for Reuse",
    "level": "inter",
    "why": "Skip login on every test by saving and reusing auth state.",
    "summary": "Skip login on every test by saving and reusing auth state.",
    "detail": {
      "why": "Skip login on every test by saving and reusing auth state.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.context().storageState({ path: 'auth.json' });\n// In config:\nuse: { storageState: 'auth.json' }"
    }
  },
  {
    "id": "s5-4",
    "section": "Network & API",
    "subtopic": "5.2 Routing & Mocking",
    "title": "page.route() — Intercept",
    "level": "inter",
    "why": "Stub or assert on every network call from the browser.",
    "summary": "Stub or assert on every network call from the browser.",
    "detail": {
      "why": "Stub or assert on every network call from the browser.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.route('**/api/users', route =>\n  route.fulfill({ status: 200, contentType: 'application/json', body: '[]' })\n);"
    }
  },
  {
    "id": "s5-5",
    "section": "Network & API",
    "subtopic": "5.2 Routing & Mocking",
    "title": "Abort Requests",
    "level": "inter",
    "why": "Block trackers, 3rd-party widgets, or simulate offline conditions.",
    "summary": "Block trackers, 3rd-party widgets, or simulate offline conditions.",
    "detail": {
      "why": "Block trackers, 3rd-party widgets, or simulate offline conditions.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.route('**/*google-analytics**', route => route.abort());"
    }
  },
  {
    "id": "s5-6",
    "section": "Network & API",
    "subtopic": "5.2 Routing & Mocking",
    "title": "Modify Requests & Responses",
    "level": "inter",
    "why": "Tweak headers, query params, or response bodies to test edge cases.",
    "summary": "Tweak headers, query params, or response bodies to test edge cases.",
    "detail": {
      "why": "Tweak headers, query params, or response bodies to test edge cases.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.route('**/api/**', async route => {\n  const res = await route.fetch();\n  const body = await res.json();\n  body.flag = true;\n  await route.fulfill({ response: res, json: body });\n});"
    }
  },
  {
    "id": "s5-7",
    "section": "Network & API",
    "subtopic": "5.2 Routing & Mocking",
    "title": "HAR Replay & Record",
    "level": "adv",
    "why": "Use real production HARs to reproduce tricky network issues offline.",
    "summary": "Use real production HARs to reproduce tricky network issues offline.",
    "detail": {
      "why": "Use real production HARs to reproduce tricky network issues offline.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.routeFromHAR('recording.har', { update: false, url: /api\\.dev/ });"
    }
  },
  {
    "id": "s5-8",
    "section": "Network & API",
    "subtopic": "5.2 Routing & Mocking",
    "title": "GraphQL Mocking",
    "level": "adv",
    "why": "Intercept by operation name to test specific branches.",
    "summary": "Intercept by operation name to test specific branches.",
    "detail": {
      "why": "Intercept by operation name to test specific branches.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.route('**/graphql', async route => {\n  const body = JSON.parse(route.request().postData()!);\n  if (body.operationName === 'GetUser') {\n    await route.fulfill({ json: { data: { user: { id: 1 } } } });\n  } else {\n    await route.continue();\n  }\n});"
    }
  },
  {
    "id": "s5-9",
    "section": "Network & API",
    "subtopic": "5.2 Routing & Mocking",
    "title": "WebSocket Interception",
    "level": "adv",
    "why": "Hook into live sockets for chat, trading, and gaming apps.",
    "summary": "Hook into live sockets for chat, trading, and gaming apps.",
    "detail": {
      "why": "Hook into live sockets for chat, trading, and gaming apps.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "page.on('websocket', ws => {\n  ws.on('framereceived', f => console.log('←', f.payload));\n});"
    }
  },
  {
    "id": "s5-10",
    "section": "Network & API",
    "subtopic": "5.3 Waiting for Network",
    "title": "waitForRequest / waitForResponse",
    "level": "inter",
    "why": "Synchronize with async backend activity.",
    "summary": "Synchronize with async backend activity.",
    "detail": {
      "why": "Synchronize with async backend activity.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "const [res] = await Promise.all([\n  page.waitForResponse(r => r.url().includes('/api/charge') && r.status() === 200),\n  page.getByRole('button', { name: 'Pay' }).click(),\n]);\nexpect(await res.json()).toMatchObject({ status: 'succeeded' });"
    }
  },
  {
    "id": "s5-11",
    "section": "Network & API",
    "subtopic": "5.3 Waiting for Network",
    "title": "waitForLoadState",
    "level": "inter",
    "why": "Know the three readiness states and pick the right one.",
    "summary": "Know the three readiness states and pick the right one.",
    "detail": {
      "why": "Know the three readiness states and pick the right one.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.goto('/x', { waitUntil: 'domcontentloaded' });\nawait page.waitForLoadState('networkidle'); // no requests for 500ms\nawait page.waitForLoadState('load');"
    }
  },
  {
    "id": "s6-1",
    "section": "Visual & A11y",
    "subtopic": "6.1 Visual Testing",
    "title": "Screenshot Comparison",
    "level": "inter",
    "why": "Catch unintended UI regressions automatically.",
    "summary": "Catch unintended UI regressions automatically.",
    "detail": {
      "why": "Catch unintended UI regressions automatically.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "await expect(page).toHaveScreenshot('home.png', {\n  maxDiffPixels: 50, fullPage: true, animations: 'disabled',\n});"
    }
  },
  {
    "id": "s6-2",
    "section": "Visual & A11y",
    "subtopic": "6.1 Visual Testing",
    "title": "Element Screenshots",
    "level": "inter",
    "why": "Targeted screenshots reduce false positives.",
    "summary": "Targeted screenshots reduce false positives.",
    "detail": {
      "why": "Targeted screenshots reduce false positives.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "await expect(page.getByTestId('card')).toHaveScreenshot('card.png');"
    }
  },
  {
    "id": "s6-3",
    "section": "Visual & A11y",
    "subtopic": "6.1 Visual Testing",
    "title": "Visual on Multiple Viewports",
    "level": "adv",
    "why": "Design breaks at different sizes — capture per breakpoint.",
    "summary": "Design breaks at different sizes — capture per breakpoint.",
    "detail": {
      "why": "Design breaks at different sizes — capture per breakpoint.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "for (const vp of [{w:1280,h:800},{w:390,h:844}]) {\n  await page.setViewportSize(vp);\n  await expect(page).toHaveScreenshot(`home-${vp.w}.png`);\n}"
    }
  },
  {
    "id": "s6-4",
    "section": "Visual & A11y",
    "subtopic": "6.1 Visual Testing",
    "title": "Snapshot Review Workflow",
    "level": "adv",
    "why": "Use `npx playwright snapshot` to triage diffs manually when needed.",
    "summary": "Use `npx playwright snapshot` to triage diffs manually when needed.",
    "detail": {
      "why": "Use `npx playwright snapshot` to triage diffs manually when needed.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "bash",
      "code": "npx playwright test --update-snapshots\nnpx playwright test --update-snapshots --test-name-pattern=\"home\""
    }
  },
  {
    "id": "s6-5",
    "section": "Visual & A11y",
    "subtopic": "6.2 Accessibility",
    "title": "Accessibility Testing (axe-core)",
    "level": "inter",
    "why": "Automated a11y scans catch 30–50% of WCAG issues before manual review.",
    "summary": "Automated a11y scans catch 30–50% of WCAG issues before manual review.",
    "detail": {
      "why": "Automated a11y scans catch 30–50% of WCAG issues before manual review.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "import AxeBuilder from '@axe-core/playwright';\nconst results = await new AxeBuilder({ page })\n  .withTags(['wcag2a','wcag2aa'])\n  .analyze();\nexpect(results.violations).toEqual([]);"
    }
  },
  {
    "id": "s6-6",
    "section": "Visual & A11y",
    "subtopic": "6.2 Accessibility",
    "title": "Keyboard-Only Navigation",
    "level": "inter",
    "why": "Every interactive element must be reachable and operable via keyboard.",
    "summary": "Every interactive element must be reachable and operable via keyboard.",
    "detail": {
      "why": "Every interactive element must be reachable and operable via keyboard.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.keyboard.press('Tab');\nawait page.keyboard.press('Enter');\nawait page.keyboard.press('Escape');"
    }
  },
  {
    "id": "s6-7",
    "section": "Visual & A11y",
    "subtopic": "6.2 Accessibility",
    "title": "ARIA & Semantic Roles",
    "level": "inter",
    "why": "Validate roles, names, and states are correctly applied.",
    "summary": "Validate roles, names, and states are correctly applied.",
    "detail": {
      "why": "Validate roles, names, and states are correctly applied.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "await expect(page.getByRole('alert')).toBeVisible();\nawait expect(page.getByRole('navigation', { name: 'Primary' })).toBeVisible();"
    }
  },
  {
    "id": "s7-1",
    "section": "Mobile",
    "subtopic": "7.1 Emulation",
    "title": "Device Emulation (iPhone/Android)",
    "level": "inter",
    "why": "Touch, viewport, and DPR differences reveal bugs only seen on real devices.",
    "summary": "Touch, viewport, and DPR differences reveal bugs only seen on real devices.",
    "detail": {
      "why": "Touch, viewport, and DPR differences reveal bugs only seen on real devices.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "const iPhone = devices['iPhone 13'];\nconst ctx = await browser.newContext({ ...iPhone });\nconst page = await ctx.newPage();\nawait page.getByRole('button').tap(); // touch event"
    }
  },
  {
    "id": "s7-2",
    "section": "Mobile",
    "subtopic": "7.1 Emulation",
    "title": "Touch Gestures",
    "level": "inter",
    "why": "Mobile apps depend on tap, swipe, pinch — emulate them with the touch API.",
    "summary": "Mobile apps depend on tap, swipe, pinch — emulate them with the touch API.",
    "detail": {
      "why": "Mobile apps depend on tap, swipe, pinch — emulate them with the touch API.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.locator('canvas').tap();\nawait page.touchscreen.tap(100, 200);\nawait page.locator('div').swipe({ direction: 'left' });"
    }
  },
  {
    "id": "s7-3",
    "section": "Mobile",
    "subtopic": "7.1 Emulation",
    "title": "Geolocation & Sensors",
    "level": "inter",
    "why": "Set the device's location, battery, and network conditions to match the user.",
    "summary": "Set the device's location, battery, and network conditions to match the user.",
    "detail": {
      "why": "Set the device's location, battery, and network conditions to match the user.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "await context.setGeolocation({ latitude: 37.77, longitude: -122.42 });\nawait client.send('Emulation.setUserAgentOverride', { userAgent: '…' });"
    }
  },
  {
    "id": "s7-4",
    "section": "Mobile",
    "subtopic": "7.1 Emulation",
    "title": "Viewport, DPR & Color Scheme",
    "level": "inter",
    "why": "HiDPI and dark mode affect rendering — assert on both.",
    "summary": "HiDPI and dark mode affect rendering — assert on both.",
    "detail": {
      "why": "HiDPI and dark mode affect rendering — assert on both.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.setViewportSize({ width: 390, height: 844 });\nawait page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });"
    }
  },
  {
    "id": "s8-1",
    "section": "Authentication",
    "subtopic": "8.1 State & Cookies",
    "title": "storageState — Auth Setup",
    "level": "inter",
    "why": "Authenticate once, reuse everywhere — saves minutes per test.",
    "summary": "Authenticate once, reuse everywhere — saves minutes per test.",
    "detail": {
      "why": "Authenticate once, reuse everywhere — saves minutes per test.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "// auth.setup.ts\ntest('auth', async ({ page }) => {\n  await page.goto('/login');\n  await page.getByLabel('Email').fill(process.env.USER!);\n  await page.getByLabel('Password').fill(process.env.PASS!);\n  await page.getByRole('button', { name: 'Sign in' }).click();\n  await page.context().storageState({ path: '.auth/user.json' });\n});"
    }
  },
  {
    "id": "s8-2",
    "section": "Authentication",
    "subtopic": "8.1 State & Cookies",
    "title": "Multiple User Roles",
    "level": "inter",
    "why": "Test admin, editor, and viewer flows with separate storage states.",
    "summary": "Test admin, editor, and viewer flows with separate storage states.",
    "detail": {
      "why": "Test admin, editor, and viewer flows with separate storage states.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "projects: [\n  { name: 'admin',  use: { storageState: '.auth/admin.json' } },\n  { name: 'editor', use: { storageState: '.auth/editor.json' } },\n  { name: 'viewer', use: { storageState: '.auth/viewer.json' } },\n]"
    }
  },
  {
    "id": "s8-3",
    "section": "Authentication",
    "subtopic": "8.1 State & Cookies",
    "title": "OAuth / SSO / MFA",
    "level": "adv",
    "why": "Mock the identity provider instead of going through real OAuth.",
    "summary": "Mock the identity provider instead of going through real OAuth.",
    "detail": {
      "why": "Mock the identity provider instead of going through real OAuth.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.route('**/oauth/token', route =>\n  route.fulfill({ json: { access_token: 'fake', id_token: 'fake' } })\n);"
    }
  },
  {
    "id": "s8-4",
    "section": "Authentication",
    "subtopic": "8.1 State & Cookies",
    "title": "Session Expiry & Refresh",
    "level": "adv",
    "why": "Test token refresh, expiry, and re-auth flows deliberately.",
    "summary": "Test token refresh, expiry, and re-auth flows deliberately.",
    "detail": {
      "why": "Test token refresh, expiry, and re-auth flows deliberately.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "await context.addCookies([{ name: 'jwt', value: expiredToken, … }]);\nawait page.goto('/dashboard');\nawait expect(page.getByText(/session expired/i)).toBeVisible();"
    }
  },
  {
    "id": "s9-1",
    "section": "Debugging",
    "subtopic": "9.1 Debug Tools",
    "title": "UI Mode",
    "level": "basic",
    "why": "Watch-mode + time-travel debugger + trace viewer in one place.",
    "summary": "Watch-mode + time-travel debugger + trace viewer in one place.",
    "detail": {
      "why": "Watch-mode + time-travel debugger + trace viewer in one place.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "bash",
      "code": "npx playwright test --ui"
    }
  },
  {
    "id": "s9-2",
    "section": "Debugging",
    "subtopic": "9.1 Debug Tools",
    "title": "Debug Mode",
    "level": "basic",
    "why": "Pins a browser, sets a breakpoint before each action.",
    "summary": "Pins a browser, sets a breakpoint before each action.",
    "detail": {
      "why": "Pins a browser, sets a breakpoint before each action.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "bash",
      "code": "npx playwright test --debug\nPWDEBUG=1 npx playwright test"
    }
  },
  {
    "id": "s9-3",
    "section": "Debugging",
    "subtopic": "9.1 Debug Tools",
    "title": "Trace Viewer",
    "level": "inter",
    "why": "Step through actions, network, console, and DOM snapshots.",
    "summary": "Step through actions, network, console, and DOM snapshots.",
    "detail": {
      "why": "Step through actions, network, console, and DOM snapshots.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "bash",
      "code": "npx playwright show-trace trace.zip"
    }
  },
  {
    "id": "s9-4",
    "section": "Debugging",
    "subtopic": "9.1 Debug Tools",
    "title": "Console Capture",
    "level": "inter",
    "why": "Surface page errors as test failures.",
    "summary": "Surface page errors as test failures.",
    "detail": {
      "why": "Surface page errors as test failures.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "page.on('console', msg => {\n  if (msg.type() === 'error') throw new Error(msg.text());\n});\npage.on('pageerror', err => { throw err; });"
    }
  },
  {
    "id": "s9-5",
    "section": "Debugging",
    "subtopic": "9.1 Debug Tools",
    "title": "Soft Assertions & continue",
    "level": "inter",
    "why": "Collect multiple failures in a single test run.",
    "summary": "Collect multiple failures in a single test run.",
    "detail": {
      "why": "Collect multiple failures in a single test run.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "await expect.soft(page.getByText('Welcome')).toBeVisible();\nawait expect.soft(page).toHaveURL(/dashboard/);\ntest.info().errors; // all collected soft errors"
    }
  },
  {
    "id": "s9-6",
    "section": "Debugging",
    "subtopic": "9.1 Debug Tools",
    "title": "page.evaluate for Debugging",
    "level": "inter",
    "why": "Read DOM state, local storage, or app internals from inside the test.",
    "summary": "Read DOM state, local storage, or app internals from inside the test.",
    "detail": {
      "why": "Read DOM state, local storage, or app internals from inside the test.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "const redux = await page.evaluate(() => (window as any).__store__.getState());\nconst html  = await page.locator('body').innerHTML();\nconst isVisible = await page.locator('h1').isVisible();"
    }
  },
  {
    "id": "s10-1",
    "section": "Advanced",
    "subtopic": "10.1 Browser Internals",
    "title": "CDP Sessions",
    "level": "expert",
    "why": "Tap into Chrome DevTools Protocol for things the high-level API can't reach (throttling, perf metrics, coverage).",
    "summary": "Tap into Chrome DevTools Protocol for things the high-level API can't reach (throttling, perf metrics, coverage).",
    "detail": {
      "why": "Tap into Chrome DevTools Protocol for things the high-level API can't reach (throttling, perf metrics, coverage).",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "const cdp = await context.newCDPSession(page);\nawait cdp.send('Network.enable');\nawait cdp.send('Network.emulateNetworkConditions', {\n  offline: false, latency: 200, downloadThroughput: 1.5e6, uploadThroughput: 750e3,\n});"
    }
  },
  {
    "id": "s10-2",
    "section": "Advanced",
    "subtopic": "10.1 Browser Internals",
    "title": "Coverage & Tracing",
    "level": "expert",
    "why": "Measure JS/CSS coverage to find unused code paths.",
    "summary": "Measure JS/CSS coverage to find unused code paths.",
    "detail": {
      "why": "Measure JS/CSS coverage to find unused code paths.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "await cdp.send('Profiler.startPreciseCoverage', { callCount: true, detailed: true });\nawait page.goto('/');\nconst { result } = await cdp.send('Profiler.takePreciseCoverage');"
    }
  },
  {
    "id": "s10-3",
    "section": "Advanced",
    "subtopic": "10.1 Browser Internals",
    "title": "HAR / Video / Trace Recording",
    "level": "adv",
    "why": "Programmatic recorders let you attach evidence to bug reports.",
    "summary": "Programmatic recorders let you attach evidence to bug reports.",
    "detail": {
      "why": "Programmatic recorders let you attach evidence to bug reports.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "await context.tracing.start({ screenshots: true, snapshots: true });\nawait page.goto('/');\nawait context.tracing.stop({ path: 'trace.zip' });\n\nconst video = await page.video()?.path();"
    }
  },
  {
    "id": "s10-4",
    "section": "Advanced",
    "subtopic": "10.1 Browser Internals",
    "title": "Browser Context Options Mastery",
    "level": "adv",
    "why": "Fine-tune viewport, locale, geolocation, colorScheme, reducedMotion, userAgent, timezone, JavaScript state.",
    "summary": "Fine-tune viewport, locale, geolocation, colorScheme, reducedMotion, userAgent, timezone, JavaScript state.",
    "detail": {
      "why": "Fine-tune viewport, locale, geolocation, colorScheme, reducedMotion, userAgent, timezone, JavaScript state.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "await browser.newContext({\n  viewport: { width: 1440, height: 900 },\n  deviceScaleFactor: 2,\n  locale: 'en-IN', timezoneId: 'Asia/Kolkata',\n  colorScheme: 'dark', reducedMotion: 'reduce',\n  permissions: ['clipboard-read','clipboard-write'],\n  userAgent: 'CustomBot/1.0', javaScriptEnabled: true,\n});"
    }
  },
  {
    "id": "s10-5",
    "section": "Advanced",
    "subtopic": "10.2 Performance",
    "title": "Core Web Vitals (Web Vitals)",
    "level": "adv",
    "why": "Quantify LCP, CLS, INP from real browser runs.",
    "summary": "Quantify LCP, CLS, INP from real browser runs.",
    "detail": {
      "why": "Quantify LCP, CLS, INP from real browser runs.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "const vitals = await page.evaluate(() => new Promise(res => {\n  const data: any = {};\n  new PerformanceObserver(l => l.getEntries().forEach(e => data[e.name] = e.startTime)).observe({type:'largest-contentful-paint', buffered:true});\n  new PerformanceObserver(l => l.getEntries().forEach(e => data.cls = (data.cls||0) + (e as any).value)).observe({type:'layout-shift', buffered:true});\n  setTimeout(() => res(data), 3000);\n}));"
    }
  },
  {
    "id": "s10-6",
    "section": "Advanced",
    "subtopic": "10.2 Performance",
    "title": "Network Throttling",
    "level": "adv",
    "why": "Simulate 3G/4G/offline to test real-world UX.",
    "summary": "Simulate 3G/4G/offline to test real-world UX.",
    "detail": {
      "why": "Simulate 3G/4G/offline to test real-world UX.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "const cdp = await page.context().newCDPSession(page);\nawait cdp.send('Network.emulateNetworkConditions', {\n  offline: false, latency: 400,\n  downloadThroughput: (400 * 1024) / 8, uploadThroughput: (400 * 1024) / 8,\n});"
    }
  },
  {
    "id": "s10-7",
    "section": "Advanced",
    "subtopic": "10.2 Performance",
    "title": "CPU Throttling",
    "level": "adv",
    "why": "Reveal jank on low-end devices by slowing the CPU 4–6x.",
    "summary": "Reveal jank on low-end devices by slowing the CPU 4–6x.",
    "detail": {
      "why": "Reveal jank on low-end devices by slowing the CPU 4–6x.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "const cdp = await page.context().newCDPSession(page);\nawait cdp.send('Emulation.setCPUThrottlingRate', { rate: 6 });"
    }
  },
  {
    "id": "s10-8",
    "section": "Advanced",
    "subtopic": "10.3 Security & Hardening",
    "title": "HTTPS / Self-Signed Certs",
    "level": "adv",
    "why": "Test staging environments without disabling cert checks app-wide.",
    "summary": "Test staging environments without disabling cert checks app-wide.",
    "detail": {
      "why": "Test staging environments without disabling cert checks app-wide.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Per-context bypass\nawait browser.newContext({ ignoreHTTPSErrors: true });"
    }
  },
  {
    "id": "s10-9",
    "section": "Advanced",
    "subtopic": "10.3 Security & Hardening",
    "title": "Cookie & Origin Isolation",
    "level": "adv",
    "why": "Prevent cross-test contamination.",
    "summary": "Prevent cross-test contamination.",
    "detail": {
      "why": "Prevent cross-test contamination.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "test.beforeEach(async ({ context }) => {\n  await context.clearCookies();\n});"
    }
  },
  {
    "id": "s10-10",
    "section": "Advanced",
    "subtopic": "10.3 Security & Hardening",
    "title": "CSP & Trusted Types",
    "level": "expert",
    "why": "Test how your app behaves under strict Content Security Policies.",
    "summary": "Test how your app behaves under strict Content Security Policies.",
    "detail": {
      "why": "Test how your app behaves under strict Content Security Policies.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "const csp = await cdp.send('Page.getFrameTree');\nawait cdp.send('Network.setBlockedURLs', { urls: ['*'] });"
    }
  },
  {
    "id": "s10-11",
    "section": "Advanced",
    "subtopic": "10.4 Multi-Player / Cross-Tab",
    "title": "Multi-Context Collaboration",
    "level": "expert",
    "why": "Two users editing the same doc in real time.",
    "summary": "Two users editing the same doc in real time.",
    "detail": {
      "why": "Two users editing the same doc in real time.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "const alice = await browser.newContext();\nconst bob   = await browser.newContext();\nconst a = await alice.newPage(); const b = await bob.newPage();\nawait a.goto('/doc/1'); await b.goto('/doc/1');\nawait a.getByTestId('editor').type('Hello from Alice');"
    }
  },
  {
    "id": "s10-12",
    "section": "Advanced",
    "subtopic": "10.4 Multi-Player / Cross-Tab",
    "title": "Cross-Tab Synchronization",
    "level": "adv",
    "why": "Validate localStorage and BroadcastChannel events across tabs.",
    "summary": "Validate localStorage and BroadcastChannel events across tabs.",
    "detail": {
      "why": "Validate localStorage and BroadcastChannel events across tabs.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "const [tab1, tab2] = await Promise.all([\n  context.waitForEvent('page'), page.click('text=Open in new tab'),\n]);\nawait tab1.bringToFront();"
    }
  },
  {
    "id": "s11-1",
    "section": "Test Types",
    "subtopic": "11.1 Specialized Tests",
    "title": "Visual Regression Suite",
    "level": "inter",
    "why": "Whole-app snapshots catch broad regressions; combine with element snapshots for precision.",
    "summary": "Whole-app snapshots catch broad regressions; combine with element snapshots for precision.",
    "detail": {
      "why": "Whole-app snapshots catch broad regressions; combine with element snapshots for precision.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "for (const page of ['/','/pricing','/docs']) {\n  await page.goto(page);\n  await expect(page).toHaveScreenshot(`${page.replace('/','_')}.png`, { fullPage: true });\n}"
    }
  },
  {
    "id": "s11-2",
    "section": "Test Types",
    "subtopic": "11.1 Specialized Tests",
    "title": "Component Testing (Storybook / CT)",
    "level": "inter",
    "why": "Test components in isolation with full Playwright APIs — no full app needed.",
    "summary": "Test components in isolation with full Playwright APIs — no full app needed.",
    "detail": {
      "why": "Test components in isolation with full Playwright APIs — no full app needed.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "// playwright-ct.config.ts\nimport { defineConfig } from '@playwright/experimental-ct-react';\nexport default defineConfig({\n  testDir: './src',\n  use: { ctPort: 3100 },\n});"
    }
  },
  {
    "id": "s11-3",
    "section": "Test Types",
    "subtopic": "11.1 Specialized Tests",
    "title": "API-only Tests",
    "level": "basic",
    "why": "Use Playwright as a fast API test runner; reuse the same reports.",
    "summary": "Use Playwright as a fast API test runner; reuse the same reports.",
    "detail": {
      "why": "Use Playwright as a fast API test runner; reuse the same reports.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "test('GET /users', async ({ request }) => {\n  const res = await request.get('/users');\n  expect(res.status()).toBe(200);\n  const body = await res.json();\n  expect(body).toHaveLength(10);\n});"
    }
  },
  {
    "id": "s11-4",
    "section": "Test Types",
    "subtopic": "11.1 Specialized Tests",
    "title": "Email Testing (MailSlurp/Mailosaur)",
    "level": "adv",
    "why": "Receive and click real email links for full activation flows.",
    "summary": "Receive and click real email links for full activation flows.",
    "detail": {
      "why": "Receive and click real email links for full activation flows.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "const inbox = await mailslurp.createInbox();\nawait page.getByLabel('Email').fill(inbox.emailAddress);\nconst email = await mailslurp.waitForLatestEmail(inbox.id);\nconst link  = /https?:\\/\\/[^\"\\s]+/.exec(email.body)?.[0];\nawait page.goto(link!);"
    }
  },
  {
    "id": "s11-5",
    "section": "Test Types",
    "subtopic": "11.1 Specialized Tests",
    "title": "PDF Generation Tests",
    "level": "adv",
    "why": "Render a page to PDF and assert the output.",
    "summary": "Render a page to PDF and assert the output.",
    "detail": {
      "why": "Render a page to PDF and assert the output.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "const pdf = await page.pdf({ format: 'A4' });\nexpect(pdf.byteLength).toBeGreaterThan(1000);"
    }
  },
  {
    "id": "s11-6",
    "section": "Test Types",
    "subtopic": "11.1 Specialized Tests",
    "title": "Upload/Download Tests",
    "level": "inter",
    "why": "Test bidirectional file flow.",
    "summary": "Test bidirectional file flow.",
    "detail": {
      "why": "Test bidirectional file flow.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "const [download] = await Promise.all([\n  page.waitForEvent('download'),\n  page.getByRole('link', { name: 'Export CSV' }).click(),\n]);\nconst path = await download.path();\nconst csv  = require('fs').readFileSync(path, 'utf8');"
    }
  },
  {
    "id": "s12-1",
    "section": "Integrations",
    "subtopic": "12.1 Ecosystem",
    "title": "Playwright + TypeScript Types",
    "level": "basic",
    "why": "Strict typing catches fixture misuse and locator mistakes at compile time.",
    "summary": "Strict typing catches fixture misuse and locator mistakes at compile time.",
    "detail": {
      "why": "Strict typing catches fixture misuse and locator mistakes at compile time.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "// tsconfig.json\n{ \"compilerOptions\": { \"strict\": true, \"noUncheckedIndexedAccess\": true } }"
    }
  },
  {
    "id": "s12-2",
    "section": "Integrations",
    "subtopic": "12.1 Ecosystem",
    "title": "ESLint Plugin for Playwright",
    "level": "inter",
    "why": "Enforce POM, no force, and no waits at lint time.",
    "summary": "Enforce POM, no force, and no waits at lint time.",
    "detail": {
      "why": "Enforce POM, no force, and no waits at lint time.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "bash",
      "code": "npm i -D eslint-plugin-playwright\n# .eslintrc\n{ \"extends\": [\"plugin:playwright/recommended\"] }"
    }
  },
  {
    "id": "s12-3",
    "section": "Integrations",
    "subtopic": "12.1 Ecosystem",
    "title": "Allure Reporting",
    "level": "inter",
    "why": "Beautiful, hierarchical, history-aware reports loved by QA leads.",
    "summary": "Beautiful, hierarchical, history-aware reports loved by QA leads.",
    "detail": {
      "why": "Beautiful, hierarchical, history-aware reports loved by QA leads.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "// reporter\nreporter: [['allure-playwright', { outputFolder: 'allure-results' }]],\nallure: { … }"
    }
  },
  {
    "id": "s12-4",
    "section": "Integrations",
    "subtopic": "12.1 Ecosystem",
    "title": "Slack/Teams Notifications",
    "level": "inter",
    "why": "Post results automatically to chat with links to failed traces.",
    "summary": "Post results automatically to chat with links to failed traces.",
    "detail": {
      "why": "Post results automatically to chat with links to failed traces.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "class SlackReporter {\n  onTestEnd(test, result) {\n    if (result.status === 'failed') postToSlack(test.title, result.error?.message);\n  }\n}"
    }
  },
  {
    "id": "s12-5",
    "section": "Integrations",
    "subtopic": "12.1 Ecosystem",
    "title": "TestRail / Xray Sync",
    "level": "adv",
    "why": "Push results back to test case management for traceability.",
    "summary": "Push results back to test case management for traceability.",
    "detail": {
      "why": "Push results back to test case management for traceability.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "// via junit reporter + custom script\nnpx playwright test --reporter=junit,./scripts/testrail-sync.ts"
    }
  },
  {
    "id": "s12-6",
    "section": "Integrations",
    "subtopic": "12.1 Ecosystem",
    "title": "Containerized Tests (Docker)",
    "level": "adv",
    "why": "Reproducible CI environments.",
    "summary": "Reproducible CI environments.",
    "detail": {
      "why": "Reproducible CI environments.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "dockerfile",
      "code": "FROM mcr.microsoft.com/playwright:v1.47.0-jammy\nWORKDIR /app\nCOPY . .\nRUN npm ci\nCMD [\"npx\",\"playwright\",\"test\"]"
    }
  },
  {
    "id": "s12-7",
    "section": "Integrations",
    "subtopic": "12.1 Ecosystem",
    "title": "Kubernetes CI",
    "level": "expert",
    "why": "Run matrix builds at scale with auto-scaling runners.",
    "summary": "Run matrix builds at scale with auto-scaling runners.",
    "detail": {
      "why": "Run matrix builds at scale with auto-scaling runners.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "yaml",
      "code": "apiVersion: batch/v1\nkind: Job\nmetadata: { name: pw-shard-1 }\nspec:\n  template:\n    spec:\n      containers:\n      - name: pw\n        image: myorg/pw:latest\n        args: [\"npx\",\"playwright\",\"test\",\"--shard=1/8\"]"
    }
  },
  {
    "id": "s13-1",
    "section": "Expert",
    "subtopic": "13.1 Scaling",
    "title": "Test Architecture at Scale",
    "level": "expert",
    "why": "Beyond 5k tests, structure, not test count, is what determines success.",
    "summary": "Beyond 5k tests, structure, not test count, is what determines success.",
    "detail": {
      "why": "Beyond 5k tests, structure, not test count, is what determines success.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "text",
      "code": "Layers:\n- Smoke  (50 tests, 2 min, every commit)\n- Sanity  (500 tests, 15 min, PRs)\n- E2E     (5000 tests, 1h, nightly)\n- Visual  (per-PR diff, 10 min)\n- A11y    (per-PR diff, 5 min)"
    }
  },
  {
    "id": "s13-2",
    "section": "Expert",
    "subtopic": "13.1 Scaling",
    "title": "Stable Selector Strategy",
    "level": "expert",
    "why": "Decide upfront: testids for dynamic data, roles for static controls, never XPath for prod.",
    "summary": "Decide upfront: testids for dynamic data, roles for static controls, never XPath for prod.",
    "detail": {
      "why": "Decide upfront: testids for dynamic data, roles for static controls, never XPath for prod.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "text",
      "code": "Decision tree:\n- Has data-testid? → use it\n- Has ARIA role + name? → getByRole\n- Just a label? → getByLabel\n- Form field with placeholder? → getByPlaceholder\n- Else → add a data-testid (raise a PR)"
    }
  },
  {
    "id": "s13-3",
    "section": "Expert",
    "subtopic": "13.1 Scaling",
    "title": "Flake Quarantine",
    "level": "expert",
    "why": "Separate known-flaky tests to a nightly run; never let them block the pipeline.",
    "summary": "Separate known-flaky tests to a nightly run; never let them block the pipeline.",
    "detail": {
      "why": "Separate known-flaky tests to a nightly run; never let them block the pipeline.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "test('flaky old thing', { tag: '@quarantine' }, async ({ page }) => {});\n// CI: --grep-invert \"@quarantine\""
    }
  },
  {
    "id": "s13-4",
    "section": "Expert",
    "subtopic": "13.1 Scaling",
    "title": "Mocking Microservices",
    "level": "expert",
    "why": "Replace 12 downstream services with deterministic fakes.",
    "summary": "Replace 12 downstream services with deterministic fakes.",
    "detail": {
      "why": "Replace 12 downstream services with deterministic fakes.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "// mountebank / wiremock\nawait mbServer.start({ port: 2525, imposters: [usersImposter, billingImposter] });"
    }
  },
  {
    "id": "s13-5",
    "section": "Expert",
    "subtopic": "13.1 Scaling",
    "title": "Data Reset Strategies",
    "level": "expert",
    "why": "Reset DB per test vs per suite — each has a cost; pick deliberately.",
    "summary": "Reset DB per test vs per suite — each has a cost; pick deliberately.",
    "detail": {
      "why": "Reset DB per test vs per suite — each has a cost; pick deliberately.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Per-test (slow, isolated)\ntest.beforeEach(async ({ db }) => { await db.reset(); });\n// Per-suite (faster, shared)\ntest.beforeAll(async ({ db }) => { await db.reset(); });"
    }
  },
  {
    "id": "s13-6",
    "section": "Expert",
    "subtopic": "13.1 Scaling",
    "title": "Parallelism Patterns",
    "level": "expert",
    "why": "Achieve sub-10-minute feedback for huge suites.",
    "summary": "Achieve sub-10-minute feedback for huge suites.",
    "detail": {
      "why": "Achieve sub-10-minute feedback for huge suites.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "text",
      "code": "- Shard by file (default)\n- Shard by tag\n- Use merge.tests for shared flows\n- Distribute via test distribution agents"
    }
  },
  {
    "id": "s13-7",
    "section": "Expert",
    "subtopic": "13.2 Code Generation",
    "title": "Playwright Codegen",
    "level": "basic",
    "why": "Record interactions and export to code for quick scaffolding.",
    "summary": "Record interactions and export to code for quick scaffolding.",
    "detail": {
      "why": "Record interactions and export to code for quick scaffolding.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "bash",
      "code": "npx playwright codegen https://myapp.dev\nnpx playwright codegen --target=ts --output=tests/login.spec.ts"
    }
  },
  {
    "id": "s13-8",
    "section": "Expert",
    "subtopic": "13.2 Code Generation",
    "title": "Trace-to-Code",
    "level": "inter",
    "why": "Open a trace and copy a runnable snippet for any recorded action.",
    "summary": "Open a trace and copy a runnable snippet for any recorded action.",
    "detail": {
      "why": "Open a trace and copy a runnable snippet for any recorded action.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "bash",
      "code": "npx playwright show-trace trace.zip\n# Click an action → 'Copy to clipboard'"
    }
  },
  {
    "id": "s13-9",
    "section": "Expert",
    "subtopic": "13.2 Code Generation",
    "title": "Locator Resolver",
    "level": "inter",
    "why": "Let the Playwright inspector recommend the best locator.",
    "summary": "Let the Playwright inspector recommend the best locator.",
    "detail": {
      "why": "Let the Playwright inspector recommend the best locator.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "bash",
      "code": "PWDEBUG=console npx playwright test\n# In the inspector: 'Explore' → right-click → \"Copy locator\""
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
    "id": "s2-19",
    "section": "Interactions",
    "subtopic": "2.1 Mouse & Keyboard",
    "title": "Mouse Wheel & Scroll",
    "level": "inter",
    "why": "page.evaluate(() => window.scrollBy(...)) does not fire wheel events. mouse.wheel() dispatches the real event.",
    "detail": {
      "why": "page.evaluate(() => window.scrollBy(...)) does not fire wheel events. mouse.wheel() dispatches the real event.",
      "how": "page.mouse.wheel(0, deltaY) for window-level scrolls; locator.hover() then mouse.wheel for element-level.",
      "when": "For feeds, long lists, and any element that lazy-loads on scroll."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.getByTestId(\"feed\").hover();\nawait page.mouse.wheel(0, 1000);\nawait expect(page.getByTestId(\"post-100\")).toBeVisible();"
    },
    "summary": "page.evaluate(() => window.scrollBy(...)) does not fire wheel events. mouse.wheel() dispatches the real event."
  },
  {
    "id": "s2-20",
    "section": "Interactions",
    "subtopic": "2.1 Mouse & Keyboard",
    "title": "Touch & Long Press",
    "level": "inter",
    "why": "Mobile web apps branch on touch vs mouse events. A mouse click may not trigger the right code path in a touch-emulated context.",
    "detail": {
      "why": "Mobile web apps branch on touch vs mouse events. A mouse click may not trigger the right code path in a touch-emulated context.",
      "how": "page.touchscreen.tap(x, y) for simple taps. For long press, use page.touchscreen.tap with a delay.",
      "when": "On mobile-emulated contexts or web apps with touch-specific code paths."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.touchscreen.tap(120, 240);\nawait page.touchscreen.tap(120, 240, { delay: 800 });"
    },
    "summary": "Mobile web apps branch on touch vs mouse events. A mouse click may not trigger the right code path in a touch-emulated context."
  },
  {
    "id": "s2-21",
    "section": "Interactions",
    "subtopic": "2.2 Form Controls",
    "title": "Form Submission Patterns",
    "level": "inter",
    "why": "Button click and Enter key can fire different events. Choosing the right trigger matches the user behavior under test.",
    "detail": {
      "why": "Button click and Enter key can fire different events. Choosing the right trigger matches the user behavior under test.",
      "how": "Click the submit button for the most realistic trigger. Use keyboard Enter for single-field submits.",
      "when": "For testing validation, form errors, and the Enter-key submit behavior."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.getByRole(\"button\", { name: \"Save\" }).click();\nawait page.getByLabel(\"Email\").press(\"Enter\");\nawait page.locator(\"form\").evaluate(f => f.requestSubmit());"
    },
    "summary": "Button click and Enter key can fire different events. Choosing the right trigger matches the user behavior under test."
  },
  {
    "id": "s2-22",
    "section": "Interactions",
    "subtopic": "2.3 Advanced Inputs",
    "title": "Native Dialogs & BeforeUnload",
    "level": "adv",
    "why": "Unhandled dialogs hang the test forever. A beforeunload dialog must be dismissed to prevent navigation cancellation.",
    "detail": {
      "why": "Unhandled dialogs hang the test forever. A beforeunload dialog must be dismissed to prevent navigation cancellation.",
      "how": "page.on(dialog, d => d.accept() or d.dismiss()). For beforeunload, register a one-time handler.",
      "when": "When the page calls window.alert, confirm, or when navigating away with unsaved changes."
    },
    "snippet": {
      "lang": "ts",
      "code": "page.on(\"dialog\", d => d.accept());\nawait page.getByRole(\"button\", { name: \"Delete\" }).click();\n\npage.once(\"dialog\", d => d.dismiss());\nawait page.getByRole(\"link\", { name: \"Home\" }).click();"
    },
    "summary": "Unhandled dialogs hang the test forever. A beforeunload dialog must be dismissed to prevent navigation cancellation."
  },
  {
    "id": "s2-23",
    "section": "Interactions",
    "subtopic": "2.2 Form Controls",
    "title": "File Download Verification",
    "level": "inter",
    "why": "Downloads are asynchronous — the file may be deleted by the time you look for it. The download event carries the path.",
    "detail": {
      "why": "Downloads are asynchronous — the file may be deleted by the time you look for it. The download event carries the path.",
      "how": "Race page.waitForEvent(download) with the triggering action. Use download.path() to read the file.",
      "when": "For any export, report, or attachment triggered by clicking a link or button."
    },
    "snippet": {
      "lang": "ts",
      "code": "const [download] = await Promise.all([\n  page.waitForEvent(\"download\"),\n  page.getByRole(\"link\", { name: \"Export CSV\" }).click(),\n]);\nconst path = await download.path();"
    },
    "summary": "Downloads are asynchronous — the file may be deleted by the time you look for it. The download event carries the path."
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
    "id": "s4-11",
    "section": "Architecture",
    "subtopic": "4.1 Page Object Model",
    "title": "Page Object Lifecycle",
    "level": "inter",
    "why": "Leaks cause shared state between tests. Fixture cleanup is the only reliable teardown mechanism.",
    "detail": {
      "why": "Leaks cause shared state between tests. Fixture cleanup is the only reliable teardown mechanism.",
      "how": "Construct the POM in the fixture setup and tear down in the cleanup (after use()).",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "const test = base.extend({\n  login: async ({ page }, use) => {\n    const pom = new LoginPage(page);\n    await pom.login(\"a@b.c\", \"pw\");\n    await use(pom);\n    await pom.reset();\n  },\n});"
    },
    "summary": "Leaks cause shared state between tests. Fixture cleanup is the only reliable teardown mechanism."
  },
  {
    "id": "s4-12",
    "section": "Architecture",
    "subtopic": "4.2 Project Patterns",
    "title": "Locator Factories",
    "level": "inter",
    "why": "Duplicating nav locators across 10 POMs means 10 places to update when the nav changes.",
    "detail": {
      "why": "Duplicating nav locators across 10 POMs means 10 places to update when the nav changes.",
      "how": "A shared function that returns locators for common elements.",
      "when": "For shared layout elements used across many page objects."
    },
    "snippet": {
      "lang": "ts",
      "code": "export const nav = (page: Page) => ({\n  home: () => page.getByRole(\"link\", { name: \"Home\" }),\n  profile: () => page.getByRole(\"link\", { name: \"Profile\" }),\n});"
    },
    "summary": "Duplicating nav locators across 10 POMs means 10 places to update when the nav changes."
  },
  {
    "id": "s4-13",
    "section": "Architecture",
    "subtopic": "4.2 Project Patterns",
    "title": "Screenplay Pattern",
    "level": "adv",
    "why": "POM couples actions to locators; Screenplay decouples them — actors can be reused with any ability.",
    "detail": {
      "why": "POM couples actions to locators; Screenplay decouples them — actors can be reused with any ability.",
      "how": "Actor performs Tasks; Tasks use Abilities (browseTheWeb). Both are composable and share state cleanly.",
      "when": "For very large suites where POM shows limitations in shared flow reuse."
    },
    "snippet": {
      "lang": "ts",
      "code": "await actor.attemptsTo(\n  BrowseTheWeb.to(\"https://example.com\"),\n  Click.on(the(SaveButton)),\n);"
    },
    "summary": "POM couples actions to locators; Screenplay decouples them — actors can be reused with any ability."
  },
  {
    "id": "s4-14",
    "section": "Architecture",
    "subtopic": "4.1 Page Object Model",
    "title": "Locators vs Actions in POM",
    "level": "inter",
    "why": "Over-exposed locators defeat POM. Over-abstracted actions hide details. The mix matters.",
    "detail": {
      "why": "Over-exposed locators defeat POM. Over-abstracted actions hide details. The mix matters.",
      "how": "Locators for atomic interactions; methods for multi-step sequences.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "export class CheckoutPage {\n  submitBtn = () => this.page.getByRole(\"button\", { name: \"Pay\" });\n  async payWith(card: string) {\n    await this.cardInput().fill(card);\n    await this.submitBtn().click();\n  }\n}"
    },
    "summary": "Over-exposed locators defeat POM. Over-abstracted actions hide details. The mix matters."
  },
  {
    "id": "s4-15",
    "section": "Architecture",
    "subtopic": "4.2 Project Patterns",
    "title": "Snapshot Testing",
    "level": "inter",
    "why": "Writing assertions for every field in a large JSON payload is tedious. Snapshots capture the whole thing and detect any change.",
    "detail": {
      "why": "Writing assertions for every field in a large JSON payload is tedious. Snapshots capture the whole thing and detect any change.",
      "how": "expect(value).toMatchSnapshot() stores the output; --update-snapshots commits the new baseline.",
      "when": "For testing API response shapes, serialization, and component rendering."
    },
    "snippet": {
      "lang": "ts",
      "code": "test(\"API response shape\", async ({ request }) => {\n  const res = await request.get(\"/api/users/1\");\n  await expect(res).toMatchSnapshot();\n});"
    },
    "summary": "Writing assertions for every field in a large JSON payload is tedious. Snapshots capture the whole thing and detect any change."
  },
  {
    "id": "s4-16",
    "section": "Architecture",
    "subtopic": "4.1 Page Object Model",
    "title": "POM vs Component Testing",
    "level": "adv",
    "why": "Component tests are faster and more focused; POM tests are more realistic. Both have a place.",
    "detail": {
      "why": "Component tests are faster and more focused; POM tests are more realistic. Both have a place.",
      "how": "POM for E2E flows; @playwright/experimental-ct-react for isolated component behavior.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "import { test } from \"@playwright/experimental-ct-react\";\ntest(\"Button renders\", async ({ mount }) => {\n  const component = await mount(<Button>Save</Button>);\n  await expect(component).toBeVisible();\n});"
    },
    "summary": "Component tests are faster and more focused; POM tests are more realistic. Both have a place."
  },
  {
    "id": "s4-17",
    "section": "Architecture",
    "subtopic": "4.2 Project Patterns",
    "title": "State Machine Testing",
    "level": "adv",
    "why": "State machine bugs (e.g. going from step 1 to step 3 directly) are hard to catch without explicit transition testing.",
    "detail": {
      "why": "State machine bugs (e.g. going from step 1 to step 3 directly) are hard to catch without explicit transition testing.",
      "how": "Model states and transitions; write tests that walk all valid paths and verify invalid transitions are blocked.",
      "when": "For flows where the user can go back, skip steps, or cancel."
    },
    "snippet": {
      "lang": "ts",
      "code": "test(\"wizard: can advance and go back\", async ({ page }) => {\n  await page.goto(\"/wizard\");\n  await page.getByRole(\"button\", { name: \"Next\" }).click();\n  await expect(page).toHaveURL(/step-2/);\n  await page.getByRole(\"button\", { name: \"Back\" }).click();\n  await expect(page).toHaveURL(/step-1/);\n});"
    },
    "summary": "State machine bugs (e.g. going from step 1 to step 3 directly) are hard to catch without explicit transition testing."
  },
  {
    "id": "s5-12",
    "section": "Network & API",
    "subtopic": "5.1 request fixture",
    "title": "Request Context Isolation",
    "level": "inter",
    "why": "Without context isolation, auth headers leak between tests. Contexts are the unit of API isolation.",
    "detail": {
      "why": "Without context isolation, auth headers leak between tests. Contexts are the unit of API isolation.",
      "how": "request.newContext() accepts baseURL, extraHTTPHeaders, cookies.",
      "when": "For multi-tenant apps, authenticated vs anonymous API calls, or different environments."
    },
    "snippet": {
      "lang": "ts",
      "code": "const api = await request.newContext({\n  baseURL: \"https://api.myapp.dev\",\n  extraHTTPHeaders: { Authorization: `Bearer ${token}` },\n});"
    },
    "summary": "Without context isolation, auth headers leak between tests. Contexts are the unit of API isolation."
  },
  {
    "id": "s5-13",
    "section": "Network & API",
    "subtopic": "5.2 Routing & Mocking",
    "title": "Mocking Error Responses",
    "level": "inter",
    "why": "Real servers do not reliably fail on demand. Mocking lets you test every error code deterministically.",
    "detail": {
      "why": "Real servers do not reliably fail on demand. Mocking lets you test every error code deterministically.",
      "how": "route.fulfill({ status: 500, body: Internal error }) to simulate server failure.",
      "when": "For verifying error handling, retry logic, and user-facing error messages."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.route(\"**/api/**\", route =>\n  route.fulfill({ status: 503, body: \"Service unavailable\" })\n);"
    },
    "summary": "Real servers do not reliably fail on demand. Mocking lets you test every error code deterministically."
  },
  {
    "id": "s5-14",
    "section": "Network & API",
    "subtopic": "5.3 Waiting for Network",
    "title": "waitForNavigation vs waitForURL",
    "level": "inter",
    "why": "Hard navigations need waitForNavigation; SPAs with client-side routing need waitForURL.",
    "detail": {
      "why": "Hard navigations need waitForNavigation; SPAs with client-side routing need waitForURL.",
      "how": "waitForNavigation races the click with load. waitForURL polls the URL until it matches.",
      "when": "For full page navigations (hard reloads) and soft navigations (SPA routes)."
    },
    "snippet": {
      "lang": "ts",
      "code": "await Promise.all([\n  page.waitForNavigation({ waitUntil: \"networkidle\" }),\n  page.getByRole(\"link\", { name: \"Docs\" }).click(),\n]);\nawait page.waitForURL(\"**/docs/**\");"
    },
    "summary": "Hard navigations need waitForNavigation; SPAs with client-side routing need waitForURL."
  },
  {
    "id": "s5-15",
    "section": "Network & API",
    "subtopic": "5.2 Routing & Mocking",
    "title": "Intercepting Static Assets",
    "level": "inter",
    "why": "Static asset mocking tests resilience and simulates CDN failures.",
    "detail": {
      "why": "Static asset mocking tests resilience and simulates CDN failures.",
      "how": "route() with fulfill and a custom body, matching the static asset URL.",
      "when": "For testing how the app renders with a missing image, failed script, or modified stylesheet."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.route(\"**/analytics.js\", route =>\n  route.fulfill({ body: \"// analytics mocked\", contentType: \"text/javascript\" })\n);"
    },
    "summary": "Static asset mocking tests resilience and simulates CDN failures."
  },
  {
    "id": "s5-16",
    "section": "Network & API",
    "subtopic": "5.1 request fixture",
    "title": "API Response Streaming",
    "level": "adv",
    "why": "Streaming is common in AI apps. Tests need to handle it differently from buffered responses.",
    "detail": {
      "why": "Streaming is common in AI apps. Tests need to handle it differently from buffered responses.",
      "how": "Use route.fulfill() with Content-Type: text/event-stream to mock SSE.",
      "when": "For apps that use Server-Sent Events or chunked JSON (AI dashboards, live feeds)."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.route(\"**/api/stream\", route => route.fulfill({\n  headers: { \"Content-Type\": \"text/event-stream\" },\n  body: \"data: hello\\n\\n\",\n}));"
    },
    "summary": "Streaming is common in AI apps. Tests need to handle it differently from buffered responses."
  },
  {
    "id": "s5-17",
    "section": "Network & API",
    "subtopic": "5.2 Routing & Mocking",
    "title": "Conditional Routing",
    "level": "adv",
    "why": "Static routing is coarse. Conditional routing stubs only specific calls while letting others through.",
    "detail": {
      "why": "Static routing is coarse. Conditional routing stubs only specific calls while letting others through.",
      "how": "Read route.request() — its headers, postData, method inform routing decisions.",
      "when": "For A/B testing, feature flags, or multi-version API mocking."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.route(\"**/api/**\", route => {\n  const req = route.request();\n  if (req.headers()[\"x-test-env\"] === \"mocked\") {\n    route.fulfill({ json: { status: \"mocked\" } });\n  } else {\n    route.continue();\n  }\n});"
    },
    "summary": "Static routing is coarse. Conditional routing stubs only specific calls while letting others through."
  },
  {
    "id": "s5-18",
    "section": "Network & API",
    "subtopic": "5.3 Waiting for Network",
    "title": "Network Idle & Busy States",
    "level": "inter",
    "why": "Apps with setInterval polling, SSE, or long-lived WebSocket connections are never networkidle.",
    "detail": {
      "why": "Apps with setInterval polling, SSE, or long-lived WebSocket connections are never networkidle.",
      "how": "Wait for a specific response (waitForResponse) or DOM element instead of networkidle.",
      "when": "For SPAs that poll periodically (heartbeats, live data) where networkidle never fires."
    },
    "snippet": {
      "lang": "ts",
      "code": "await Promise.all([\n  page.waitForResponse(r => r.url().includes(\"/api/loaded\")),\n  page.reload(),\n]);"
    },
    "summary": "Apps with setInterval polling, SSE, or long-lived WebSocket connections are never networkidle."
  },
  {
    "id": "s5-19",
    "section": "Network & API",
    "subtopic": "5.2 Routing & Mocking",
    "title": "Service Worker Mocking",
    "level": "adv",
    "why": "Service workers intercept at a lower level. Page-level routing covers the same URLs for testing purposes.",
    "detail": {
      "why": "Service workers intercept at a lower level. Page-level routing covers the same URLs for testing purposes.",
      "how": "Grant service-worker-storage permission; use page.route for the same URLs the SW intercepts.",
      "when": "For testing PWA offline mode, cache behavior, and background sync."
    },
    "snippet": {
      "lang": "ts",
      "code": "await context.grantPermissions([\"service-worker-storage\"]);\nawait page.route(\"**/app-shell.js\", route =>\n  route.fulfill({ body: \"console.log(\\\"sw mock\\\")\", contentType: \"application/javascript\" })\n);"
    },
    "summary": "Service workers intercept at a lower level. Page-level routing covers the same URLs for testing purposes."
  },
  {
    "id": "s6-8",
    "section": "Visual & A11y",
    "subtopic": "6.1 Visual Testing",
    "title": "Dark Mode Screenshots",
    "level": "inter",
    "why": "A component that looks fine in light mode may break in dark mode. Visual tests must cover both.",
    "detail": {
      "why": "A component that looks fine in light mode may break in dark mode. Visual tests must cover both.",
      "how": "Set colorScheme: \"dark\" on the context and take screenshots per theme.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "const ctx = await browser.newContext({ colorScheme: \"dark\" });\nconst page = await ctx.newPage();\nawait expect(page).toHaveScreenshot(\"checkout-dark.png\");"
    },
    "summary": "A component that looks fine in light mode may break in dark mode. Visual tests must cover both."
  },
  {
    "id": "s6-9",
    "section": "Visual & A11y",
    "subtopic": "6.1 Visual Testing",
    "title": "Masking Dynamic Elements",
    "level": "inter",
    "why": "A timestamp that changes every second makes every screenshot unique. Masking the dynamic area eliminates this noise.",
    "detail": {
      "why": "A timestamp that changes every second makes every screenshot unique. Masking the dynamic area eliminates this noise.",
      "how": "mask: [page.locator(.ad-banner)] option on toHaveScreenshot.",
      "when": "For pages with live clocks, ads, or user-specific content."
    },
    "snippet": {
      "lang": "ts",
      "code": "await expect(page).toHaveScreenshot(\"home.png\", {\n  mask: [page.locator(\".ad-banner\")],\n});"
    },
    "summary": "A timestamp that changes every second makes every screenshot unique. Masking the dynamic area eliminates this noise."
  },
  {
    "id": "s6-10",
    "section": "Visual & A11y",
    "subtopic": "6.2 Accessibility",
    "title": "Focus Management & Focus Ring",
    "level": "inter",
    "why": "WCAG 2.1 SC 2.4.7 requires visible focus indicators. Testing them prevents regressions.",
    "detail": {
      "why": "WCAG 2.1 SC 2.4.7 requires visible focus indicators. Testing them prevents regressions.",
      "how": "Focus an element and assert its CSS or the :focus-visible style.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.getByLabel(\"Search\").focus();\nawait expect(page.locator(\"[data-testid=search-input]\")).toHaveCSS(\"outline-color\", \"rgb(0, 95, 247)\");"
    },
    "summary": "WCAG 2.1 SC 2.4.7 requires visible focus indicators. Testing them prevents regressions."
  },
  {
    "id": "s6-11",
    "section": "Visual & A11y",
    "subtopic": "6.2 Accessibility",
    "title": "Color Contrast Testing",
    "level": "adv",
    "why": "Low contrast text is the most common a11y violation. Automated checks catch it before it ships.",
    "detail": {
      "why": "Low contrast text is the most common a11y violation. Automated checks catch it before it ships.",
      "how": "Use @axe-core/playwright with a custom color contrast rule, or evaluate computed styles.",
      "when": "For validating UI color choices during design review or automated a11y scans."
    },
    "snippet": {
      "lang": "ts",
      "code": "const contrast = await page.evaluate(el => getComputedStyle(el).color, page.locator(\"h1\"));"
    },
    "summary": "Low contrast text is the most common a11y violation. Automated checks catch it before it ships."
  },
  {
    "id": "s6-12",
    "section": "Visual & A11y",
    "subtopic": "6.1 Visual Testing",
    "title": "CLS (Layout Shift) Detection",
    "level": "adv",
    "why": "CLS frustrates users and is a Google ranking factor. Automated detection catches it in tests.",
    "detail": {
      "why": "CLS frustrates users and is a Google ranking factor. Automated detection catches it in tests.",
      "how": "Use page.evaluate to read Layout Instability API (layoutShift values).",
      "when": "For pages where ads, images, or fonts load after initial paint."
    },
    "snippet": {
      "lang": "ts",
      "code": "const cls = await page.evaluate(() => new PerformanceObserver(l => l.getEntries())\n  .observe({ type: \"layout-shift\", buffered: true }));\nawait page.waitForTimeout(2000);"
    },
    "summary": "CLS frustrates users and is a Google ranking factor. Automated detection catches it in tests."
  },
  {
    "id": "s6-13",
    "section": "Visual & A11y",
    "subtopic": "6.2 Accessibility",
    "title": "ARIA Live Regions",
    "level": "adv",
    "why": "Screen reader users rely on live regions to hear dynamic content. Missing them makes the app inaccessible.",
    "detail": {
      "why": "Screen reader users rely on live regions to hear dynamic content. Missing them makes the app inaccessible.",
      "how": "Check for aria-live, aria-atomic attributes on the announcement element.",
      "when": "For testing notifications, status messages, and dynamic UI updates."
    },
    "snippet": {
      "lang": "ts",
      "code": "await expect(page.getByRole(\"alert\")).toHaveAttribute(\"aria-live\", \"polite\");\nawait page.getByRole(\"button\", { name: \"Submit\" }).click();"
    },
    "summary": "Screen reader users rely on live regions to hear dynamic content. Missing them makes the app inaccessible."
  },
  {
    "id": "s6-14",
    "section": "Visual & A11y",
    "subtopic": "6.1 Visual Testing",
    "title": "Full-Page vs Element Screenshots",
    "level": "inter",
    "why": "Full-page screenshots include the entire document, which can catch scrollbar artifacts. Element screenshots are faster and more targeted.",
    "detail": {
      "why": "Full-page screenshots include the entire document, which can catch scrollbar artifacts. Element screenshots are faster and more targeted.",
      "how": "page.screenshot({ fullPage: true }) or locator.screenshot().",
      "when": "For comprehensive regression (full-page) or targeted component checks (element)."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.screenshot({ path: \"full.png\", fullPage: true });\nawait page.locator(\".card\").screenshot({ path: \"card.png\" });"
    },
    "summary": "Full-page screenshots include the entire document, which can catch scrollbar artifacts. Element screenshots are faster and more targeted."
  },
  {
    "id": "s7-5",
    "section": "Mobile",
    "subtopic": "7.1 Emulation",
    "title": "Network Throttling (Mobile)",
    "level": "inter",
    "why": "Without throttling, mobile-optimized UIs pass tests but fail in production on real networks.",
    "detail": {
      "why": "Without throttling, mobile-optimized UIs pass tests but fail in production on real networks.",
      "how": "Use CDP to set Network.emulateNetworkConditions with low throughput.",
      "when": "For testing perceived performance on slow connections."
    },
    "snippet": {
      "lang": "ts",
      "code": "const cdp = await context.newCDPSession(page);\nawait cdp.send(\"Network.emulateNetworkConditions\", {\n  offline: false, latency: 200, downloadThroughput: 200 * 1024 / 8,\n});"
    },
    "summary": "Without throttling, mobile-optimized UIs pass tests but fail in production on real networks."
  },
  {
    "id": "s7-6",
    "section": "Mobile",
    "subtopic": "7.1 Emulation",
    "title": "Offline Mode Testing",
    "level": "inter",
    "why": "An offline failure that users hit in elevators and subways should be caught in CI, not reported by users.",
    "detail": {
      "why": "An offline failure that users hit in elevators and subways should be caught in CI, not reported by users.",
      "how": "Set offline: true via CDP or via page.route() aborting all requests.",
      "when": "For testing offline-capable PWAs and apps that cache assets."
    },
    "snippet": {
      "lang": "ts",
      "code": "const cdp = await context.newCDPSession(page);\nawait cdp.send(\"Network.emulateNetworkConditions\", { offline: true });\nawait expect(page.getByText(\"You are offline\")).toBeVisible();"
    },
    "summary": "An offline failure that users hit in elevators and subways should be caught in CI, not reported by users."
  },
  {
    "id": "s7-7",
    "section": "Mobile",
    "subtopic": "7.1 Emulation",
    "title": "iPhone & iPad Profiles",
    "level": "inter",
    "why": "iOS Safari handles CSS, fonts, and JavaScript slightly differently from Android Chrome.",
    "detail": {
      "why": "iOS Safari handles CSS, fonts, and JavaScript slightly differently from Android Chrome.",
      "how": "Use devices[\"iPhone 13 Pro\"] or devices[\"iPad (gen 7)\"] in the context.",
      "when": "For testing iOS-specific rendering, notch handling, or Safari quirks."
    },
    "snippet": {
      "lang": "ts",
      "code": "const iPhone = devices[\"iPhone 13 Pro\"];\nconst ctx = await browser.newContext({ ...iPhone });"
    },
    "summary": "iOS Safari handles CSS, fonts, and JavaScript slightly differently from Android Chrome."
  },
  {
    "id": "s7-8",
    "section": "Mobile",
    "subtopic": "7.1 Emulation",
    "title": "Android Device Profiles",
    "level": "inter",
    "why": "A layout that works on an iPhone may break on a Pixel due to different DPR and viewport combinations.",
    "detail": {
      "why": "A layout that works on an iPhone may break on a Pixel due to different DPR and viewport combinations.",
      "how": "Use predefined devices like Pixel 5 or configure a custom device profile.",
      "when": "For testing Android-specific rendering, especially for responsive layouts."
    },
    "snippet": {
      "lang": "ts",
      "code": "const pixel = devices[\"Pixel 5\"];\nconst ctx = await browser.newContext({ ...pixel });"
    },
    "summary": "A layout that works on an iPhone may break on a Pixel due to different DPR and viewport combinations."
  },
  {
    "id": "s7-9",
    "section": "Mobile",
    "subtopic": "7.1 Emulation",
    "title": "Orientation (Portrait/Landscape)",
    "level": "inter",
    "why": "A portrait-first design may have horizontal overflow in landscape. Testing both catches this.",
    "detail": {
      "why": "A portrait-first design may have horizontal overflow in landscape. Testing both catches this.",
      "how": "Pass orientation: \"landscape\" in the device profile or call page.setViewportSize().",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "const ctx = await browser.newContext({\n  viewport: { width: 844, height: 390 },\n  isLandscape: true,\n});"
    },
    "summary": "A portrait-first design may have horizontal overflow in landscape. Testing both catches this."
  },
  {
    "id": "s7-10",
    "section": "Mobile",
    "subtopic": "7.1 Emulation",
    "title": "Simulating Slow Rendering",
    "level": "adv",
    "why": "A buttery-smooth animation on a MacBook may be janky on a mid-range Android phone.",
    "detail": {
      "why": "A buttery-smooth animation on a MacBook may be janky on a mid-range Android phone.",
      "how": "Use CDP to set CPU throttling rate (slowdown factor).",
      "when": "For testing how animations feel on low-end devices."
    },
    "snippet": {
      "lang": "ts",
      "code": "const cdp = await page.context().newCDPSession(page);\nawait cdp.send(\"Emulation.setCPUThrottlingRate\", { rate: 4 });"
    },
    "summary": "A buttery-smooth animation on a MacBook may be janky on a mid-range Android phone."
  },
  {
    "id": "s7-11",
    "section": "Mobile",
    "subtopic": "7.1 Emulation",
    "title": "Touch Event Precision",
    "level": "adv",
    "why": "Mouse.click dispatches a mouse event, not a touch event. Some frameworks only listen for touch.",
    "detail": {
      "why": "Mouse.click dispatches a mouse event, not a touch event. Some frameworks only listen for touch.",
      "how": "page.touchscreen.tap(x, y) dispatches a real touch event with touch coordinates.",
      "when": "For testing touch-specific behavior on real mobile devices or emulators."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.touchscreen.tap(200, 400);\nawait page.touchscreen.tap(100, 200);\nawait page.touchscreen.tap(300, 600);"
    },
    "summary": "Mouse.click dispatches a mouse event, not a touch event. Some frameworks only listen for touch."
  },
  {
    "id": "s7-12",
    "section": "Mobile",
    "subtopic": "7.1 Emulation",
    "title": "Safe Area Insets",
    "level": "inter",
    "why": "Content behind the notch is invisible to users. Safe area testing prevents this common mobile bug.",
    "detail": {
      "why": "Content behind the notch is invisible to users. Safe area testing prevents this common mobile bug.",
      "how": "Check the env(screen) safe-area-inset values via page.evaluate.",
      "when": "For testing that critical content is not hidden behind notches or rounded corners."
    },
    "snippet": {
      "lang": "ts",
      "code": "const insets = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue(\"padding-top\"));"
    },
    "summary": "Content behind the notch is invisible to users. Safe area testing prevents this common mobile bug."
  },
  {
    "id": "s7-13",
    "section": "Mobile",
    "subtopic": "7.1 Emulation",
    "title": "Mobile Keyboard Input",
    "level": "inter",
    "why": "On mobile, the virtual keyboard takes up screen space. If the input is hidden behind it, the user cannot submit the form.",
    "detail": {
      "why": "On mobile, the virtual keyboard takes up screen space. If the input is hidden behind it, the user cannot submit the form.",
      "how": "Set a mobile device; focus an input; check that the element is scrolled into view.",
      "when": "For testing form flows on mobile where the keyboard covers inputs."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.locator(\"[data-testid=comment-input]\").tap();\nawait expect(page.locator(\"[data-testid=comment-input]\")).toBeInViewport();"
    },
    "summary": "On mobile, the virtual keyboard takes up screen space. If the input is hidden behind it, the user cannot submit the form."
  },
  {
    "id": "s7-14",
    "section": "Mobile",
    "subtopic": "7.1 Emulation",
    "title": "User Agent Override",
    "level": "inter",
    "why": "Some CDNs and servers route to different content based on user agent. Overriding it lets you test the mobile path from a desktop browser.",
    "detail": {
      "why": "Some CDNs and servers route to different content based on user agent. Overriding it lets you test the mobile path from a desktop browser.",
      "how": "Set userAgent in newContext() or via CDP.",
      "when": "For testing responsive design or mobile-specific server responses."
    },
    "snippet": {
      "lang": "ts",
      "code": "const ctx = await browser.newContext({\n  userAgent: \"Mozilla/5.0 (iPhone; CPU iPhone OS 16_0)\",\n});"
    },
    "summary": "Some CDNs and servers route to different content based on user agent. Overriding it lets you test the mobile path from a desktop browser."
  },
  {
    "id": "s8-5",
    "section": "Authentication",
    "subtopic": "8.1 State & Cookies",
    "title": "Cookie Manipulation",
    "level": "inter",
    "why": "Setting cookies directly is faster than going through the UI and lets you craft exact edge case states.",
    "detail": {
      "why": "Setting cookies directly is faster than going through the UI and lets you craft exact edge case states.",
      "how": "context.addCookies([{ name, value, domain, path, expires }]).",
      "when": "For testing expired tokens, partial sessions, or custom cookie-based auth."
    },
    "snippet": {
      "lang": "ts",
      "code": "await context.addCookies([{\n  name: \"session\", value: \"expired-token\",\n  domain: \"myapp.dev\", path: \"/\",\n  expires: Math.floor(Date.now() / 1000) - 3600,\n}]);"
    },
    "summary": "Setting cookies directly is faster than going through the UI and lets you craft exact edge case states."
  },
  {
    "id": "s8-6",
    "section": "Authentication",
    "subtopic": "8.1 State & Cookies",
    "title": "Token Refresh Flows",
    "level": "adv",
    "why": "Silent token refresh failures lock users out. Tests should cover the refresh cycle end-to-end.",
    "detail": {
      "why": "Silent token refresh failures lock users out. Tests should cover the refresh cycle end-to-end.",
      "how": "Set an expired access token + valid refresh token; navigate; assert the new token is used.",
      "when": "For apps using short-lived access tokens with refresh tokens."
    },
    "snippet": {
      "lang": "ts",
      "code": "await context.addCookies([\n  { name: \"access_token\", value: \"expired\" },\n  { name: \"refresh_token\", value: \"valid-refresh\" },\n]);\nawait page.goto(\"/dashboard\");\nawait expect(page).not.toHaveURL(/login/);"
    },
    "summary": "Silent token refresh failures lock users out. Tests should cover the refresh cycle end-to-end."
  },
  {
    "id": "s8-7",
    "section": "Authentication",
    "subtopic": "8.1 State & Cookies",
    "title": "Bypass Login with Signed Tokens",
    "level": "adv",
    "why": "A pre-signed token is faster than any UI login and works even if the login UI changes.",
    "detail": {
      "why": "A pre-signed token is faster than any UI login and works even if the login UI changes.",
      "how": "Generate a JWT with the same secret the app uses; set it as a cookie or localStorage.",
      "when": "For fast test setup in suites that need authenticated state on every test."
    },
    "snippet": {
      "lang": "ts",
      "code": "const token = jwt.sign({ userId: 1, role: \"admin\" }, process.env.JWT_SECRET);\nawait context.addCookies([{ name: \"jwt\", value: token, domain: \"myapp.dev\", path: \"/\" }]);"
    },
    "summary": "A pre-signed token is faster than any UI login and works even if the login UI changes."
  },
  {
    "id": "s8-8",
    "section": "Authentication",
    "subtopic": "8.1 State & Cookies",
    "title": "Concurrent Session Testing",
    "level": "adv",
    "why": "Concurrent session limits are a security feature. Testing them verifies they work correctly.",
    "detail": {
      "why": "Concurrent session limits are a security feature. Testing them verifies they work correctly.",
      "how": "Create two contexts with the same user; navigate both; assert the expected behavior.",
      "when": "For apps that track concurrent sessions and force logout on second login."
    },
    "snippet": {
      "lang": "ts",
      "code": "const ctx1 = await browser.newContext();\nconst ctx2 = await browser.newContext();\nconst page1 = await ctx1.newPage();\nconst page2 = await ctx2.newPage();"
    },
    "summary": "Concurrent session limits are a security feature. Testing them verifies they work correctly."
  },
  {
    "id": "s8-9",
    "section": "Authentication",
    "subtopic": "8.1 State & Cookies",
    "title": "Password Reset Flow",
    "level": "inter",
    "why": "A broken password reset locks users out permanently. This is a critical path that needs E2E coverage.",
    "detail": {
      "why": "A broken password reset locks users out permanently. This is a critical path that needs E2E coverage.",
      "how": "Use Mailosaur/MailSlurp to intercept the reset email and extract the link.",
      "when": "For testing the full reset flow with real or mocked email delivery."
    },
    "snippet": {
      "lang": "ts",
      "code": "const email = await mailslurp.waitForLatestEmail(inbox.id);\nconst link = email.body.match(/https:\\/\\/[^\"\\s]+/)[0];\nawait page.goto(link);"
    },
    "summary": "A broken password reset locks users out permanently. This is a critical path that needs E2E coverage."
  },
  {
    "id": "s8-10",
    "section": "Authentication",
    "subtopic": "8.1 State & Cookies",
    "title": "Magic Link Authentication",
    "level": "adv",
    "why": "Magic links are passwordless and phishing-resistant. The test must verify the link is consumed exactly once.",
    "detail": {
      "why": "Magic links are passwordless and phishing-resistant. The test must verify the link is consumed exactly once.",
      "how": "Extract the magic link from a test email inbox; navigate to it; assert the session is created.",
      "when": "For apps that use magic link login instead of passwords."
    },
    "snippet": {
      "lang": "ts",
      "code": "const email = await mailslurp.waitForLatestEmail(inbox.id);\nawait page.goto(email.body.match(/https:\\/\\/[^\"\\s]+/)[0]);\nawait expect(page).toHaveURL(/dashboard/);"
    },
    "summary": "Magic links are passwordless and phishing-resistant. The test must verify the link is consumed exactly once."
  },
  {
    "id": "s8-11",
    "section": "Authentication",
    "subtopic": "8.1 State & Cookies",
    "title": "Login Rate Limiting",
    "level": "adv",
    "why": "A missing or bypassable rate limit is a critical security vulnerability. E2E testing complements penetration testing here.",
    "detail": {
      "why": "A missing or bypassable rate limit is a critical security vulnerability. E2E testing complements penetration testing here.",
      "how": "Attempt multiple logins rapidly; assert the response or UI indicates rate limiting.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "for (let i = 0; i < 10; i++) {\n  await page.getByLabel(\"Password\").fill(\"wrong\");\n  await page.getByRole(\"button\", { name: \"Sign in\" }).click();\n}\nawait expect(page.getByText(/too many attempts/i)).toBeVisible();"
    },
    "summary": "A missing or bypassable rate limit is a critical security vulnerability. E2E testing complements penetration testing here."
  },
  {
    "id": "s8-12",
    "section": "Authentication",
    "subtopic": "8.1 State & Cookies",
    "title": "Session Storage vs Cookie Storage",
    "level": "inter",
    "why": "sessionStorage is tab-scoped and cleared on tab close. Testing with cookies alone misses this storage mechanism.",
    "detail": {
      "why": "sessionStorage is tab-scoped and cleared on tab close. Testing with cookies alone misses this storage mechanism.",
      "how": "page.evaluate(() => sessionStorage.setItem(token, value)) sets session storage.",
      "when": "For SPAs that store auth state in sessionStorage instead of cookies."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.evaluate(() => {\n  sessionStorage.setItem(\"auth_token\", \"eyJhbGciOiJIUzI1NiJ9...\");\n});"
    },
    "summary": "sessionStorage is tab-scoped and cleared on tab close. Testing with cookies alone misses this storage mechanism."
  },
  {
    "id": "s8-13",
    "section": "Authentication",
    "subtopic": "8.1 State & Cookies",
    "title": "Remember Me & Persistent Sessions",
    "level": "inter",
    "why": "Persistent sessions are a common feature. A regression here could log users out unexpectedly.",
    "detail": {
      "why": "Persistent sessions are a common feature. A regression here could log users out unexpectedly.",
      "how": "Check the remember-me checkbox; save storageState; create a new context; navigate.",
      "when": "For testing persistent login and the 30-day session behavior."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.getByLabel(\"Remember me\").check();\nawait page.context().storageState({ path: \"persistent-auth.json\" });"
    },
    "summary": "Persistent sessions are a common feature. A regression here could log users out unexpectedly."
  },
  {
    "id": "s9-7",
    "section": "Debugging",
    "subtopic": "9.1 Debug Tools",
    "title": "page.on — All Events",
    "level": "inter",
    "why": "Event listeners give you insight into what the browser is doing without modifying the app code.",
    "detail": {
      "why": "Event listeners give you insight into what the browser is doing without modifying the app code.",
      "how": "page.on(\"request\", ...), page.on(\"response\", ...), page.on(\"console\", ...), page.on(\"pageerror\", ...).",
      "when": "For capturing logs, tracing network, and diagnosing page crashes."
    },
    "snippet": {
      "lang": "ts",
      "code": "page.on(\"request\", r => console.log(\"->\", r.method(), r.url()));\npage.on(\"pageerror\", err => test.fail(\"JS error: \" + err.message));"
    },
    "summary": "Event listeners give you insight into what the browser is doing without modifying the app code."
  },
  {
    "id": "s9-8",
    "section": "Debugging",
    "subtopic": "9.1 Debug Tools",
    "title": "Test Inspector (Playwright)",
    "level": "inter",
    "why": "The Inspector shows you exactly what Playwright sees, making it the fastest way to debug missing elements.",
    "detail": {
      "why": "The Inspector shows you exactly what Playwright sees, making it the fastest way to debug missing elements.",
      "how": "Run tests with PWDEBUG=console or npx playwright test --debug.",
      "when": "For exploring the page DOM and finding the best locator for an element."
    },
    "snippet": {
      "lang": "bash",
      "code": "PWDEBUG=console npx playwright test"
    },
    "summary": "The Inspector shows you exactly what Playwright sees, making it the fastest way to debug missing elements."
  },
  {
    "id": "s9-9",
    "section": "Debugging",
    "subtopic": "9.1 Debug Tools",
    "title": "Trace Viewer Deep Dive",
    "level": "inter",
    "why": "A trace tells you what the page looked like at each action. Stack traces only show where the code failed, not why.",
    "detail": {
      "why": "A trace tells you what the page looked like at each action. Stack traces only show where the code failed, not why.",
      "how": "npx playwright show-trace trace.zip. Navigate through actions, see snapshots, network, and console per step.",
      "when": "After a CI failure — download the trace zip and open it in the Trace Viewer."
    },
    "snippet": {
      "lang": "bash",
      "code": "npx playwright show-trace test-results/shard-1/trace.zip"
    },
    "summary": "A trace tells you what the page looked like at each action. Stack traces only show where the code failed, not why."
  },
  {
    "id": "s9-10",
    "section": "Debugging",
    "subtopic": "9.1 Debug Tools",
    "title": "Custom Logging & Annotations",
    "level": "adv",
    "why": "Custom annotations make the Playwright HTML report a living document of test intent and decisions.",
    "detail": {
      "why": "Custom annotations make the Playwright HTML report a living document of test intent and decisions.",
      "how": "test.info().annotations.push({ type, description }); or test.step() for timing.",
      "when": "For logging structured data that appears in the Playwright report."
    },
    "snippet": {
      "lang": "ts",
      "code": "test(\"checkout\", async ({ page }) => {\n  test.info().annotations.push({ type: \"feature\", description: \"New checkout flow v2\" });\n});"
    },
    "summary": "Custom annotations make the Playwright HTML report a living document of test intent and decisions."
  },
  {
    "id": "s9-11",
    "section": "Debugging",
    "subtopic": "9.1 Debug Tools",
    "title": "Network Log Capture",
    "level": "inter",
    "why": "A failing test on CI may not show which API call failed. Capturing the log and attaching it to the test report helps reproduce locally.",
    "detail": {
      "why": "A failing test on CI may not show which API call failed. Capturing the log and attaching it to the test report helps reproduce locally.",
      "how": "page.on(request, ...) and page.on(response, ...) collect all network events.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "const logs = [];\npage.on(\"response\", r => { if (r.status() >= 400) logs.push({ url: r.url(), status: r.status() }); });"
    },
    "summary": "A failing test on CI may not show which API call failed. Capturing the log and attaching it to the test report helps reproduce locally."
  },
  {
    "id": "s9-12",
    "section": "Debugging",
    "subtopic": "9.1 Debug Tools",
    "title": "DOM State Inspection",
    "level": "inter",
    "why": "Sometimes the page renders differently in CI than locally. Inspecting the DOM remotely is the fastest way to find the difference.",
    "detail": {
      "why": "Sometimes the page renders differently in CI than locally. Inspecting the DOM remotely is the fastest way to find the difference.",
      "how": "page.evaluate(() => document.querySelectorAll(css-selector).length) or locator.evaluateAll().",
      "when": "When a locator fails unexpectedly or the DOM state is unclear."
    },
    "snippet": {
      "lang": "ts",
      "code": "const count = await page.locator(\".item\").count();\nconsole.log(\"Items found:\", count);"
    },
    "summary": "Sometimes the page renders differently in CI than locally. Inspecting the DOM remotely is the fastest way to find the difference."
  },
  {
    "id": "s10-13",
    "section": "Advanced",
    "subtopic": "10.1 Browser Internals",
    "title": "Custom CDP Commands",
    "level": "expert",
    "why": "The Playwright API is a subset of CDP. Anything CDP can do, you can do through cdp.send().",
    "detail": {
      "why": "The Playwright API is a subset of CDP. Anything CDP can do, you can do through cdp.send().",
      "how": "cdp.send(\"Target.createTarget\", { url: \"about:blank\" }) calls any CDP method.",
      "when": "For accessing browser features not exposed by the Playwright API."
    },
    "snippet": {
      "lang": "ts",
      "code": "const cdp = await page.context().newCDPSession(page);\nawait cdp.send(\"Network.enable\");\nawait cdp.send(\"Network.setCacheDisabled\", { cacheDisabled: true });"
    },
    "summary": "The Playwright API is a subset of CDP. Anything CDP can do, you can do through cdp.send()."
  },
  {
    "id": "s10-14",
    "section": "Advanced",
    "subtopic": "10.2 Performance",
    "title": "Memory Profiling",
    "level": "expert",
    "why": "E2E tests run the full app — memory issues that unit tests miss will surface here.",
    "detail": {
      "why": "E2E tests run the full app — memory issues that unit tests miss will surface here.",
      "how": "Use CDP HeapProfiler to take snapshots and compare them between test phases.",
      "when": "For diagnosing memory bloat or leak-like behavior in long-running test sessions."
    },
    "snippet": {
      "lang": "ts",
      "code": "const cdp = await page.context().newCDPSession(page);\nawait cdp.send(\"HeapProfiler.collectGarbage\");\nawait cdp.send(\"HeapProfiler.takeSnapshot\", { reportProgress: false });"
    },
    "summary": "E2E tests run the full app — memory issues that unit tests miss will surface here."
  },
  {
    "id": "s10-15",
    "section": "Advanced",
    "subtopic": "10.2 Performance",
    "title": "Paint & Rendering Profiling",
    "level": "expert",
    "why": "A 200ms paint block on a button click is a UX problem. The Performance API reveals exactly which paint took so long.",
    "detail": {
      "why": "A 200ms paint block on a button click is a UX problem. The Performance API reveals exactly which paint took so long.",
      "how": "Use PerformanceObserver to capture paint entries and measure render time.",
      "when": "For diagnosing slow rendering, especially on mobile or low-end devices."
    },
    "snippet": {
      "lang": "ts",
      "code": "const paints = await page.evaluate(() => new Promise(res => {\n  new PerformanceObserver(l => l.getEntries().forEach(e => res(e.startTime))).observe({ type: \"paint\", buffered: true });\n}));"
    },
    "summary": "A 200ms paint block on a button click is a UX problem. The Performance API reveals exactly which paint took so long."
  },
  {
    "id": "s10-16",
    "section": "Advanced",
    "subtopic": "10.3 Security & Hardening",
    "title": "Content Security Policy Testing",
    "level": "expert",
    "why": "A misconfigured CSP can block legitimate scripts. E2E testing ensures the CSP is applied correctly in the browser context.",
    "detail": {
      "why": "A misconfigured CSP can block legitimate scripts. E2E testing ensures the CSP is applied correctly in the browser context.",
      "how": "Use CDP to inspect response headers and the SecurityDetails.",
      "when": "For security testing of the Content Security Policy configuration."
    },
    "snippet": {
      "lang": "ts",
      "code": "page.on(\"response\", async r => {\n  const csp = r.headers()[\"content-security-policy\"];\n  if (csp) console.log(\"CSP:\", csp);\n});"
    },
    "summary": "A misconfigured CSP can block legitimate scripts. E2E testing ensures the CSP is applied correctly in the browser context."
  },
  {
    "id": "s10-17",
    "section": "Advanced",
    "subtopic": "10.3 Security & Hardening",
    "title": "Secure Context Requirements",
    "level": "expert",
    "why": "A feature that works on localhost but fails in production on HTTPS is a deployment risk.",
    "detail": {
      "why": "A feature that works on localhost but fails in production on HTTPS is a deployment risk.",
      "how": "Create contexts on HTTP and HTTPS; assert that secure features are blocked on HTTP.",
      "when": "For testing that secure-only features behave correctly on HTTP vs HTTPS."
    },
    "snippet": {
      "lang": "ts",
      "code": "const ctx = await browser.newContext({\n  baseURL: \"http://insecure.local\",\n  permissions: [\"geolocation\"],\n});"
    },
    "summary": "A feature that works on localhost but fails in production on HTTPS is a deployment risk."
  },
  {
    "id": "s10-18",
    "section": "Advanced",
    "subtopic": "10.4 Multi-Player / Cross-Tab",
    "title": "BroadcastChannel Messaging",
    "level": "expert",
    "why": "Without explicit hooks, Playwright cannot see the inter-tab messaging channel.",
    "detail": {
      "why": "Without explicit hooks, Playwright cannot see the inter-tab messaging channel.",
      "how": "page.evaluate(() => new BroadcastChannel(updates).postMessage(...)) to dispatch.",
      "when": "For testing real-time apps that synchronize tabs via BroadcastChannel."
    },
    "snippet": {
      "lang": "ts",
      "code": "const [tab1, tab2] = await Promise.all([\n  context.waitForEvent(\"page\"),\n  page.click(\"text=Open new tab\"),\n]);"
    },
    "summary": "Without explicit hooks, Playwright cannot see the inter-tab messaging channel."
  },
  {
    "id": "s10-19",
    "section": "Advanced",
    "subtopic": "10.4 Multi-Player / Cross-Tab",
    "title": "Shared Worker Testing",
    "level": "expert",
    "why": "SharedWorkers are a performance optimization used by some apps. Testing them ensures the optimization works correctly.",
    "detail": {
      "why": "SharedWorkers are a performance optimization used by some apps. Testing them ensures the optimization works correctly.",
      "how": "Navigate to a page that registers the SharedWorker; use page.evaluate to interact with it.",
      "when": "For testing features backed by a SharedWorker (real-time sync, caching)."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.goto(\"/app-with-shared-worker\");\nconst w = await page.evaluate(() => navigator.serviceWorker.getRegistrations());"
    },
    "summary": "SharedWorkers are a performance optimization used by some apps. Testing them ensures the optimization works correctly."
  },
  {
    "id": "s10-20",
    "section": "Advanced",
    "subtopic": "10.2 Performance",
    "title": "Interaction to Next Paint (INP)",
    "level": "adv",
    "why": "A high INP indicates the page is unresponsive during user interaction — a direct UX problem.",
    "detail": {
      "why": "A high INP indicates the page is unresponsive during user interaction — a direct UX problem.",
      "how": "Use PerformanceObserver with type: \"event\" to capture interaction delays.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "const inp = await page.evaluate(() => new Promise(res => {\n  new PerformanceObserver(l => { l.getEntries().forEach(e => { if (e.interactionId) res(e.duration); }); }).observe({ type: \"event\", buffered: true });\n}));"
    },
    "summary": "A high INP indicates the page is unresponsive during user interaction — a direct UX problem."
  },
  {
    "id": "s11-7",
    "section": "Test Types",
    "subtopic": "11.1 Specialized Tests",
    "title": "PDF Accessibility Testing",
    "level": "adv",
    "why": "Accessibility applies to PDFs too. A PDF without tags is inaccessible to screen reader users.",
    "detail": {
      "why": "Accessibility applies to PDFs too. A PDF without tags is inaccessible to screen reader users.",
      "how": "Download the PDF; parse with pdf-parse or pdf.js; assert structure (headings, alt text).",
      "when": "For apps that serve PDFs and must meet accessibility standards."
    },
    "snippet": {
      "lang": "ts",
      "code": "const [download] = await Promise.all([\n  page.waitForEvent(\"download\"),\n  page.getByRole(\"link\", { name: \"Download report\" }).click(),\n]);"
    },
    "summary": "Accessibility applies to PDFs too. A PDF without tags is inaccessible to screen reader users."
  },
  {
    "id": "s11-8",
    "section": "Test Types",
    "subtopic": "11.1 Specialized Tests",
    "title": "Browser Storage (localStorage / IndexedDB)",
    "level": "inter",
    "why": "localStorage is a common data store. A regression in storage can cause data loss for users.",
    "detail": {
      "why": "localStorage is a common data store. A regression in storage can cause data loss for users.",
      "how": "page.evaluate(() => localStorage.setItem(...)); page.reload(); page.evaluate(() => localStorage.getItem(...)).",
      "when": "For testing persistence across page reloads and session restoration."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.evaluate(() => localStorage.setItem(\"cart\", JSON.stringify({ items: [1, 2] })));\nawait page.reload();"
    },
    "summary": "localStorage is a common data store. A regression in storage can cause data loss for users."
  },
  {
    "id": "s11-9",
    "section": "Test Types",
    "subtopic": "11.1 Specialized Tests",
    "title": "Service Worker Registration",
    "level": "adv",
    "why": "A service worker that fails to register silently means no offline support, no push notifications, no caching.",
    "detail": {
      "why": "A service worker that fails to register silently means no offline support, no push notifications, no caching.",
      "how": "Check navigator.serviceWorker.controller, listen for the controllerchange event.",
      "when": "For PWA testing and verifying offline capabilities."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.goto(\"/pwa-app\");\nawait page.waitForFunction(() => navigator.serviceWorker.controller !== null);"
    },
    "summary": "A service worker that fails to register silently means no offline support, no push notifications, no caching."
  },
  {
    "id": "s11-10",
    "section": "Test Types",
    "subtopic": "11.1 Specialized Tests",
    "title": "WebSocket Stress Testing",
    "level": "expert",
    "why": "A WebSocket that drops under load causes silent data loss. Stress testing reveals the breaking point.",
    "detail": {
      "why": "A WebSocket that drops under load causes silent data loss. Stress testing reveals the breaking point.",
      "how": "Open multiple WebSocket connections; send/receive messages; assert they are all received.",
      "when": "For real-time apps (chat, trading, gaming) that depend on socket stability."
    },
    "snippet": {
      "lang": "ts",
      "code": "const connections = [];\nfor (let i = 0; i < 10; i++) {\n  const ws = await page.evaluate(() => new WebSocket(\"wss://myapp.dev/ws\"));\n  connections.push(ws);\n}"
    },
    "summary": "A WebSocket that drops under load causes silent data loss. Stress testing reveals the breaking point."
  },
  {
    "id": "s11-11",
    "section": "Test Types",
    "subtopic": "11.1 Specialized Tests",
    "title": "Notification Testing",
    "level": "inter",
    "why": "Notification permission can be denied silently. Testing ensures the flow handles denial gracefully.",
    "detail": {
      "why": "Notification permission can be denied silently. Testing ensures the flow handles denial gracefully.",
      "how": "Grant notification permission; trigger a notification; capture it via CDP.",
      "when": "For apps that use browser notifications for alerts or reminders."
    },
    "snippet": {
      "lang": "ts",
      "code": "const ctx = await browser.newContext({ permissions: [\"notifications\"] });"
    },
    "summary": "Notification permission can be denied silently. Testing ensures the flow handles denial gracefully."
  },
  {
    "id": "s11-12",
    "section": "Test Types",
    "subtopic": "11.1 Specialized Tests",
    "title": "Drag and Drop with HTML5 API",
    "level": "inter",
    "why": "dragTo() synthesizes mouse events, not drag events. Apps listening for dragstart/dragover need the real event types.",
    "detail": {
      "why": "dragTo() synthesizes mouse events, not drag events. Apps listening for dragstart/dragover need the real event types.",
      "how": "Dispatch dragstart, dragover, and drop events via page.evaluate().",
      "when": "For testing apps that use the native HTML5 DnD API."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.evaluate(() => {\n  const dt = new DataTransfer();\n  const dragStart = new DragEvent(\"dragstart\", { bubbles: true, dataTransfer: dt });\n  document.querySelector(\"#source\").dispatchEvent(dragStart);\n});"
    },
    "summary": "dragTo() synthesizes mouse events, not drag events. Apps listening for dragstart/dragover need the real event types."
  },
  {
    "id": "s11-13",
    "section": "Test Types",
    "subtopic": "11.1 Specialized Tests",
    "title": "Performance Budget Tests",
    "level": "adv",
    "why": "A performance regression that slips into production can hurt SEO and UX. Automated budgets prevent regressions.",
    "detail": {
      "why": "A performance regression that slips into production can hurt SEO and UX. Automated budgets prevent regressions.",
      "how": "Assert on LCP, INP, CLS values measured in the test against budget thresholds.",
      "when": "For teams with Core Web Vitals SLAs in their performance budget."
    },
    "snippet": {
      "lang": "ts",
      "code": "const lcp = await page.evaluate(() => performance.getEntriesByType(\"largest-contentful-paint\").pop()?.startTime);\nexpect(lcp).toBeLessThan(2500);"
    },
    "summary": "A performance regression that slips into production can hurt SEO and UX. Automated budgets prevent regressions."
  },
  {
    "id": "s12-8",
    "section": "Integrations",
    "subtopic": "12.1 Ecosystem",
    "title": "Playwright with Vite / Next.js",
    "level": "inter",
    "why": "HMR and SSR frameworks behave differently from static files. The dev server config ensures the test runner waits for the right state.",
    "detail": {
      "why": "HMR and SSR frameworks behave differently from static files. The dev server config ensures the test runner waits for the right state.",
      "how": "Use webServer in playwright.config.ts to start the dev server; set baseURL accordingly.",
      "when": "For Next.js, Nuxt, Vite, or SvelteKit projects with their own dev servers."
    },
    "snippet": {
      "lang": "ts",
      "code": "export default defineConfig({\n  webServer: {\n    command: \"npm run dev\",\n    url: \"http://localhost:3000\",\n    reuseExistingServer: !process.env.CI,\n  },\n});"
    },
    "summary": "HMR and SSR frameworks behave differently from static files. The dev server config ensures the test runner waits for the right state."
  },
  {
    "id": "s12-9",
    "section": "Integrations",
    "subtopic": "12.1 Ecosystem",
    "title": "Jest & Vitest Integration",
    "level": "inter",
    "why": "Vitest and @playwright/test are independent. You can use both — Vitest for unit tests, Playwright for E2E.",
    "detail": {
      "why": "Vitest and @playwright/test are independent. You can use both — Vitest for unit tests, Playwright for E2E.",
      "how": "Use @playwright/test as the test runner; it replaces Vitest for E2E specs.",
      "when": "For projects using Vitest as the test runner and wanting Playwright for E2E."
    },
    "snippet": {
      "lang": "ts",
      "code": "export default defineConfig({\n  testMatch: \"**/*.spec.ts\",\n  use: { baseURL: \"http://localhost:5173\" },\n});"
    },
    "summary": "Vitest and @playwright/test are independent. You can use both — Vitest for unit tests, Playwright for E2E."
  },
  {
    "id": "s12-10",
    "section": "Integrations",
    "subtopic": "12.1 Ecosystem",
    "title": "GitHub PR Annotations",
    "level": "inter",
    "why": "PR annotations make failures visible where the code change is being reviewed, without leaving GitHub.",
    "detail": {
      "why": "PR annotations make failures visible where the code change is being reviewed, without leaving GitHub.",
      "how": "Use the GitHub Actions reporter or a custom reporter that posts to the Checks API.",
      "when": "For getting test failures inline in the GitHub PR diff view."
    },
    "snippet": {
      "lang": "ts",
      "code": "const octokit = new Octokit({ auth: process.env.GITHUB_TOKEN });"
    },
    "summary": "PR annotations make failures visible where the code change is being reviewed, without leaving GitHub."
  },
  {
    "id": "s12-11",
    "section": "Integrations",
    "subtopic": "12.1 Ecosystem",
    "title": "BrowserStack / Sauce Labs",
    "level": "adv",
    "why": "Emulators catch most issues, but real devices reveal driver-specific bugs, font rendering issues, and OEM-specific behaviors.",
    "detail": {
      "why": "Emulators catch most issues, but real devices reveal driver-specific bugs, font rendering issues, and OEM-specific behaviors.",
      "how": "Use @playwright/test browserWSEndpoint to connect to cloud browsers.",
      "when": "For cross-browser testing that requires real devices, not just emulators."
    },
    "snippet": {
      "lang": "ts",
      "code": "use: {\n  browserWSEndpoint: `wss://cdp.browserstack.com/playwright?key=${process.env.BROWSERSTACK_KEY}`,\n},"
    },
    "summary": "Emulators catch most issues, but real devices reveal driver-specific bugs, font rendering issues, and OEM-specific behaviors."
  },
  {
    "id": "s12-12",
    "section": "Integrations",
    "subtopic": "12.1 Ecosystem",
    "title": "Datadog / New Relic Integration",
    "level": "adv",
    "why": "Seeing test performance in the same dashboard as production metrics gives context to both.",
    "detail": {
      "why": "Seeing test performance in the same dashboard as production metrics gives context to both.",
      "how": "Use a custom reporter that POSTs results to the APM ingestion endpoint.",
      "when": "For correlating E2E test results with production performance data."
    },
    "snippet": {
      "lang": "ts",
      "code": "class APMReporter {\n  onTestEnd(test, result) {\n    fetch(\"https://apm.datadoghq.com/api/v1/series\", { method: \"POST\", body: JSON.stringify(...) });\n  }\n}"
    },
    "summary": "Seeing test performance in the same dashboard as production metrics gives context to both."
  },
  {
    "id": "s12-13",
    "section": "Integrations",
    "subtopic": "12.1 Ecosystem",
    "title": "Playwright with Bun",
    "level": "inter",
    "why": "Bun starts faster than Node and compiles TypeScript natively. For large suites, this can cut minutes off CI.",
    "detail": {
      "why": "Bun starts faster than Node and compiles TypeScript natively. For large suites, this can cut minutes off CI.",
      "how": "bun test or bun playwright test with a Bun-compatible config.",
      "when": "For projects using Bun as the runtime and wanting faster test execution."
    },
    "snippet": {
      "lang": "bash",
      "code": "bun add -d @playwright/test\nbunx playwright install"
    },
    "summary": "Bun starts faster than Node and compiles TypeScript natively. For large suites, this can cut minutes off CI."
  },
  {
    "id": "s12-14",
    "section": "Integrations",
    "subtopic": "12.1 Ecosystem",
    "title": "Playwright with pnpm Workspaces",
    "level": "inter",
    "why": "pnpm strict dependency management can cause resolution issues with Playwright. Workspace configuration ensures correct paths.",
    "detail": {
      "why": "pnpm strict dependency management can cause resolution issues with Playwright. Workspace configuration ensures correct paths.",
      "how": "Reference fixture packages via workspace protocol in package.json; Playwright resolves them automatically.",
      "when": "In pnpm monorepos with shared test fixture packages."
    },
    "snippet": {
      "lang": "ts",
      "code": "import { defineConfig } from \"@playwright/test\";\nimport { resolve } from \"path\";\nexport default defineConfig({\n  testDir: \"./apps/web-e2e/tests\",\n});"
    },
    "summary": "pnpm strict dependency management can cause resolution issues with Playwright. Workspace configuration ensures correct paths."
  },
  {
    "id": "s13-10",
    "section": "Expert",
    "subtopic": "13.1 Scaling",
    "title": "Test Distribution Agents",
    "level": "expert",
    "why": "Even sharding by file has limits. Distribution agents allow a cluster of machines to run a single coherent suite.",
    "detail": {
      "why": "Even sharding by file has limits. Distribution agents allow a cluster of machines to run a single coherent suite.",
      "how": "Run the Playwright test distribution agent alongside the test server.",
      "when": "For organizations with massive test suites that need sub-10-minute feedback loops."
    },
    "snippet": {
      "lang": "bash",
      "code": "npx playwright test-server --port 53705\nnpx playwright test-agent --server ws://localhost:53705"
    },
    "summary": "Even sharding by file has limits. Distribution agents allow a cluster of machines to run a single coherent suite."
  },
  {
    "id": "s13-11",
    "section": "Expert",
    "subtopic": "13.1 Scaling",
    "title": "Canonical Test ID Strategy",
    "level": "expert",
    "why": "A test that can only be identified by its title changes every time the title changes. A canonical ID is stable across renames.",
    "detail": {
      "why": "A test that can only be identified by its title changes every time the title changes. A canonical ID is stable across renames.",
      "how": "Derive the ID from file path + test title: \"tests/checkout.spec.ts:checkout-with-card\".",
      "when": "For correlating test results across runs, CI systems, and test management tools."
    },
    "snippet": {
      "lang": "ts",
      "code": "const id = `${testInfo.file}-${testInfo.title}`;"
    },
    "summary": "A test that can only be identified by its title changes every time the title changes. A canonical ID is stable across renames."
  },
  {
    "id": "s13-12",
    "section": "Expert",
    "subtopic": "13.1 Scaling",
    "title": "Test Suite Performance Budget",
    "level": "expert",
    "why": "An ever-growing suite is a slow CI. A hard budget prevents it from degrading without bounds.",
    "detail": {
      "why": "An ever-growing suite is a slow CI. A hard budget prevents it from degrading without bounds.",
      "how": "Use the Playwright test server to track suite timing and fail CI if it exceeds the budget.",
      "when": "For teams with SLAs on how long a test run can take."
    },
    "snippet": {
      "lang": "ts",
      "code": "timeout: 60_000, workers: 8"
    },
    "summary": "An ever-growing suite is a slow CI. A hard budget prevents it from degrading without bounds."
  },
  {
    "id": "s13-13",
    "section": "Expert",
    "subtopic": "13.1 Scaling",
    "title": "Test Impact Analysis",
    "level": "expert",
    "why": "A 5k-test suite that runs 40 minutes blocks developer flow. Running only affected tests keeps the feedback loop fast.",
    "detail": {
      "why": "A 5k-test suite that runs 40 minutes blocks developer flow. Running only affected tests keeps the feedback loop fast.",
      "how": "Use a tool (Jest/test-impact, Coverage Badges) that maps files to tests and skips unaffected ones.",
      "when": "For large monorepos where a full suite is too slow for every PR."
    },
    "snippet": {
      "lang": "bash",
      "code": "npx test-impact --changed-files=$(git diff --name-only origin/main)"
    },
    "summary": "A 5k-test suite that runs 40 minutes blocks developer flow. Running only affected tests keeps the feedback loop fast."
  },
  {
    "id": "s13-14",
    "section": "Expert",
    "subtopic": "13.2 Code Generation",
    "title": "AI-Assisted Test Generation",
    "level": "expert",
    "why": "AI generation accelerates test authoring by 5-10x, but every generated test must be reviewed and stabilized.",
    "detail": {
      "why": "AI generation accelerates test authoring by 5-10x, but every generated test must be reviewed and stabilized.",
      "how": "Use Playwright Codegen with an AI model, or tools like Diffblue, Mabl.",
      "when": "For bootstrapping new feature tests or generating edge cases from a description."
    },
    "snippet": {
      "lang": "bash",
      "code": "npx playwright codegen --ai https://myapp.dev"
    },
    "summary": "AI generation accelerates test authoring by 5-10x, but every generated test must be reviewed and stabilized."
  },
  {
    "id": "s13-15",
    "section": "Expert",
    "subtopic": "13.2 Code Generation",
    "title": "Recording from HAR Files",
    "level": "expert",
    "why": "HAR-based tests are the closest to real-user behavior without the complexity of browser-based recording.",
    "detail": {
      "why": "HAR-based tests are the closest to real-user behavior without the complexity of browser-based recording.",
      "how": "Use the Playwright HAR recorder to capture real traffic, then generate tests from it.",
      "when": "For converting real user sessions into automated tests."
    },
    "snippet": {
      "lang": "bash",
      "code": "npx playwright open --browser chromium --load-har https://example.com.har"
    },
    "summary": "HAR-based tests are the closest to real-user behavior without the complexity of browser-based recording."
  },
  {
    "id": "s13-16",
    "section": "Expert",
    "subtopic": "13.1 Scaling",
    "title": "Golden Master Testing",
    "level": "expert",
    "why": "Writing individual assertions for 50 fields is tedious. A golden master catches any change, then you decide if it is a bug or expected.",
    "detail": {
      "why": "Writing individual assertions for 50 fields is tedious. A golden master catches any change, then you decide if it is a bug or expected.",
      "how": "Serialize the complete response/UI state; compare against the stored golden master.",
      "when": "For APIs or transformations with many outputs that are hard to assert individually."
    },
    "snippet": {
      "lang": "ts",
      "code": "expect(current).toMatchObject(master);"
    },
    "summary": "Writing individual assertions for 50 fields is tedious. A golden master catches any change, then you decide if it is a bug or expected."
  },
  {
    "id": "s13-17",
    "section": "Expert",
    "subtopic": "13.1 Scaling",
    "title": "Mutation Testing for Test Quality",
    "level": "expert",
    "why": "A test suite that passes even when the code is broken is worthless. Mutation testing measures the true coverage.",
    "detail": {
      "why": "A test suite that passes even when the code is broken is worthless. Mutation testing measures the true coverage.",
      "how": "Use Stryker or Pitest to randomly change operators and assertions; verify tests fail.",
      "when": "For measuring the quality and coverage of your test suite."
    },
    "snippet": {
      "lang": "bash",
      "code": "npx stryker run"
    },
    "summary": "A test suite that passes even when the code is broken is worthless. Mutation testing measures the true coverage."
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
  },
  {
    "id": "s2-19",
    "section": "Interactions",
    "subtopic": "2.4 Touch & Drag",
    "title": "Simulating Drag and Drop",
    "level": "inter",
    "why": "Native drag and drop events rely on specific HTML5 drag events that standard click-and-move mouse triggers often miss.",
    "detail": {
      "why": "Native drag and drop events rely on specific HTML5 drag events that standard click-and-move mouse triggers often miss.",
      "how": "Use await sourceLocator.dragTo(targetLocator) or explicit mouse.down() and mouse.move() coordinate calculations.",
      "when": "Use when testing Kanban boards (Jira, Trello), file upload drop zones, or reorderable lists."
    },
    "snippet": {
      "lang": "ts",
      "code": "const source = page.getByTestId('item-1');\nconst target = page.getByTestId('column-done');\nawait source.dragTo(target);"
    }
  },
  {
    "id": "s2-20",
    "section": "Interactions",
    "subtopic": "2.4 Touch & Drag",
    "title": "Uploading Multiple Files",
    "level": "inter",
    "why": "Testing multi-file upload inputs requires passing array file paths cleanly without opening native OS file picker dialogs.",
    "detail": {
      "why": "Testing multi-file upload inputs requires passing array file paths cleanly without opening native OS file picker dialogs.",
      "how": "Call locator.setInputFiles(['file1.pdf', 'file2.jpg']) directly on the input element.",
      "when": "Crucial for document management systems, media gallery uploaders, and bulk data import forms."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.getByLabel('Upload documents').setInputFiles([\n  'path/to/doc1.pdf',\n  'path/to/doc2.pdf'\n]);"
    }
  },
  {
    "id": "s2-21",
    "section": "Interactions",
    "subtopic": "2.4 Touch & Drag",
    "title": "Handling Clipboard Operations",
    "level": "adv",
    "why": "Browser permissions normally block reading and writing to the system clipboard during automated testing.",
    "detail": {
      "why": "Browser permissions normally block reading and writing to the system clipboard during automated testing.",
      "how": "Grant 'clipboard-read' and 'clipboard-write' permissions via context.grantPermissions() before triggering copy/paste actions.",
      "when": "Essential for testing copy-to-clipboard buttons, code snippet copy actions, and rich text paste functionality."
    },
    "snippet": {
      "lang": "ts",
      "code": "await context.grantPermissions(['clipboard-read', 'clipboard-write']);\nawait page.getByRole('button', { name: 'Copy Code' }).click();\nconst text = await page.evaluate(() => navigator.clipboard.readText());"
    }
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
  },
  {
    "id": "s4-11",
    "section": "Architecture",
    "subtopic": "4.3 POM Design",
    "title": "Component Object Model (COM)",
    "level": "adv",
    "why": "Monolithic Page Objects become bloated when pages contain reusable UI components like navbars, modals, or datatables.",
    "detail": {
      "why": "Monolithic Page Objects become bloated when pages contain reusable UI components like navbars, modals, or datatables.",
      "how": "Decompose page objects into smaller component classes (e.g. HeaderComponent, TableComponent) accepting a Locator in their constructor.",
      "when": "Ideal for enterprise SaaS applications with shared navigation headers, complex filter sidebars, or reusable modal dialogs."
    },
    "snippet": {
      "lang": "ts",
      "code": "export class TableComponent {\n  constructor(private readonly root: Locator) {}\n  async getRowText(index: number) { return this.root.locator('tr').nth(index).textContent(); }\n}"
    }
  },
  {
    "id": "s4-12",
    "section": "Architecture",
    "subtopic": "4.3 POM Design",
    "title": "Builder Pattern for Test Data",
    "level": "adv",
    "why": "Hardcoding test data objects across multiple test files creates high maintenance costs when API schemas change.",
    "detail": {
      "why": "Hardcoding test data objects across multiple test files creates high maintenance costs when API schemas change.",
      "how": "Implement a UserBuilder class with fluent chaining methods (e.g. withEmail(), withRole()) returning validated test payload objects.",
      "when": "Use in large test suites requiring dynamic user creation, multi-role access testing, or complex form payload generation."
    },
    "snippet": {
      "lang": "ts",
      "code": "const user = new UserBuilder().withRole('Admin').withStatus('Active').build();"
    }
  },
  {
    "id": "s5-12",
    "section": "Network & API",
    "subtopic": "5.4 Advanced Network",
    "title": "HAR Recording and Replay",
    "level": "adv",
    "why": "Testing against live backend services can be slow and unpredictable during offline or isolated CI runs.",
    "detail": {
      "why": "Testing against live backend services can be slow and unpredictable during offline or isolated CI runs.",
      "how": "Record network traffic to a HAR file using page.routeFromHAR('mocks.har', { update: false }).",
      "when": "Use HAR replay for offline frontend development testing, regression suites against stable APIs, and ultra-fast CI execution."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.routeFromHAR('./hars/api-responses.har', {\n  url: '*/**/api/v1/**',\n  notFound: 'fallback'\n});"
    }
  },
  {
    "id": "s5-13",
    "section": "Network & API",
    "subtopic": "5.4 Advanced Network",
    "title": "Mocking WebSockets & EventSource",
    "level": "expert",
    "why": "Real-time applications using WebSockets or Server-Sent Events are difficult to test without controlling server event timing.",
    "detail": {
      "why": "Real-time applications using WebSockets or Server-Sent Events are difficult to test without controlling server event timing.",
      "how": "Use page.evaluate() to inject mock WebSocket constructors or intercept socket frames via Playwright's WebSocket route API.",
      "when": "Crucial for testing live chat applications, financial ticker dashboards, and real-time notification systems."
    },
    "snippet": {
      "lang": "ts",
      "code": "page.on('websocket', ws => {\n  ws.on('framereceived', frame => console.log('WS Received:', frame.payload));\n});"
    }
  },
  {
    "id": "s5-14",
    "section": "Network & API",
    "subtopic": "5.4 Advanced Network",
    "title": "Clock & Time Manipulation (page.clock)",
    "level": "inter",
    "why": "Tests that rely on setTimeout, intervals, or specific dates can be slow or flaky when waiting for real-world time to elapse.",
    "detail": {
      "why": "Tests that rely on setTimeout, intervals, or specific dates can be slow or flaky when waiting for real-world time to elapse.",
      "how": "Use page.clock.install() and page.clock.fastForward('05:00') to instantly advance browser time.",
      "when": "Ideal for testing session timeout popups, auto-save timers, countdown clocks, and scheduled notifications without sleeping."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.clock.install();\nawait page.goto('/dashboard');\nawait page.clock.fastForward(300000); // Fast forward 5 mins"
    }
  },
  {
    "id": "s6-8",
    "section": "Visual & A11y",
    "subtopic": "6.3 Visual Advanced",
    "title": "Visual Snapshot Masking & Elements Ignore",
    "level": "inter",
    "why": "Dynamic content like timestamps, avatars, or animated banners cause visual snapshot comparisons to fail unexpectedly.",
    "detail": {
      "why": "Dynamic content like timestamps, avatars, or animated banners cause visual snapshot comparisons to fail unexpectedly.",
      "how": "Pass { mask: [page.getByTestId('timestamp')] } to expect(page).toHaveScreenshot().",
      "when": "Use in visual regression tests to hide dynamic ads, live clocks, user profile pictures, or randomized IDs."
    },
    "snippet": {
      "lang": "ts",
      "code": "await expect(page).toHaveScreenshot({\n  mask: [page.getByTestId('dynamic-clock'), page.locator('.ad-banner')]\n});"
    }
  },
  {
    "id": "s7-5",
    "section": "Mobile",
    "subtopic": "7.2 Advanced Emulation",
    "title": "Geolocation and Permission Mocking",
    "level": "inter",
    "why": "Testing location-aware web applications requires injecting custom latitude/longitude and overriding browser permission prompts.",
    "detail": {
      "why": "Testing location-aware web applications requires injecting custom latitude/longitude and overriding browser permission prompts.",
      "how": "Configure context.grantPermissions(['geolocation']) and context.setGeolocation({ latitude: 37.7749, longitude: -122.4194 }).",
      "when": "Essential for testing store locators, delivery address auto-detection, and local currency/language selectors."
    },
    "snippet": {
      "lang": "ts",
      "code": "const context = await browser.newContext({\n  permissions: ['geolocation'],\n  geolocation: { latitude: 48.8566, longitude: 2.3522 }\n});"
    }
  },
  {
    "id": "s8-5",
    "section": "Authentication",
    "subtopic": "8.2 Auth Patterns",
    "title": "Multi-Role Session Reuse",
    "level": "adv",
    "why": "Logging in via UI before every single test creates massive overhead and slows down test execution.",
    "detail": {
      "why": "Logging in via UI before every single test creates massive overhead and slows down test execution.",
      "how": "Pre-generate auth state files for different roles (admin.json, user.json) during global setup, then consume them in projects.",
      "when": "Drastically speeds up test suites testing permission-based access control across multiple user roles."
    },
    "snippet": {
      "lang": "ts",
      "code": "// playwright.config.ts\nprojects: [\n  { name: 'admin-tests', use: { storageState: 'playwright/.auth/admin.json' } },\n  { name: 'user-tests', use: { storageState: 'playwright/.auth/user.json' } }\n];"
    }
  },
  {
    "id": "s9-7",
    "section": "Debugging",
    "subtopic": "9.2 Advanced Debugging",
    "title": "Console & Page Error Listener Hooks",
    "level": "basic",
    "why": "Uncaught browser exceptions or JavaScript console errors can indicate critical app bugs even if the UI element is present.",
    "detail": {
      "why": "Uncaught browser exceptions or JavaScript console errors can indicate critical app bugs even if the UI element is present.",
      "how": "Listen to page.on('pageerror', error => ...) and page.on('console', msg => ...) to capture runtime frontend exceptions.",
      "when": "Add to test suites to automatically fail tests whenever uncaught JS exceptions or severe console errors occur."
    },
    "snippet": {
      "lang": "ts",
      "code": "page.on('pageerror', error => {\n  console.error('Unhandled Exception:', error.message);\n});"
    }
  },
  {
    "id": "s10-5",
    "section": "Advanced",
    "subtopic": "10.2 Custom Tooling",
    "title": "Custom Fixture Extensions",
    "level": "adv",
    "why": "Repeating setup/teardown logic in test files leads to duplicate code and messy maintainability.",
    "detail": {
      "why": "Repeating setup/teardown logic in test files leads to duplicate code and messy maintainability.",
      "how": "Extend base test using test.extend<{ myFixture: MyClass }> to auto-instantiate custom services, API clients, or page models.",
      "when": "Standard pattern in enterprise Playwright automation projects to cleanly inject domain services into test signatures."
    },
    "snippet": {
      "lang": "ts",
      "code": "export const test = baseTest.extend<{ apiUser: UserClient }>({\n  apiUser: async ({ request }, use) => {\n    const client = new UserClient(request);\n    await use(client);\n  }\n});"
    }
  },
  {
    "id": "s14-1",
    "section": "Interview Prep",
    "subtopic": "14.1 Core Fundamentals Q&A",
    "title": "Q1: What is Playwright and how does it differ from Selenium?",
    "level": "basic",
    "why": "Playwright uses CDP (Chrome DevTools Protocol) and custom web APIs over WebSockets, offering faster execution, zero flakiness auto-waiting, and native multi-browser support compared to Selenium's HTTP WebDriver.",
    "summary": "Playwright uses CDP (Chrome DevTools Protocol) and custom web APIs over WebSockets, offering faster execution, zero flakiness auto-waiting, and native multi-browser support compared to Selenium's HTTP WebDriver.",
    "detail": {
      "why": "Playwright uses CDP (Chrome DevTools Protocol) and custom web APIs over WebSockets, offering faster execution, zero flakiness auto-waiting, and native multi-browser support compared to Selenium's HTTP WebDriver.",
      "how": "Use Playwright's async API and single binary driver architecture.",
      "when": "When interviewing for senior automation roles requiring modern stack migration."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Practical implementation for Q1: What is Playwright and how does it differ from Selenium?\nimport { test, expect } from '@playwright/test';\n\ntest('Interview Demo', async ({ page }) => {\n  await page.goto('/');\n  // Core pattern demonstration\n  await expect(page).toHaveTitle(/.*Playwright/);\n});"
    }
  },
  {
    "id": "s14-2",
    "section": "Interview Prep",
    "subtopic": "14.1 Core Fundamentals Q&A",
    "title": "Q2: Explain auto-waiting in Playwright.",
    "level": "basic",
    "why": "Playwright automatically performs actionability checks (visible, stable, receives events, enabled) before performing clicks or fills, eliminating manual sleeps.",
    "summary": "Playwright automatically performs actionability checks (visible, stable, receives events, enabled) before performing clicks or fills, eliminating manual sleeps.",
    "detail": {
      "why": "Playwright automatically performs actionability checks (visible, stable, receives events, enabled) before performing clicks or fills, eliminating manual sleeps.",
      "how": "Rely on built-in locator actionability instead of custom sleep functions.",
      "when": "When discussing test stability and flakiness reduction."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Practical implementation for Q2: Explain auto-waiting in Playwright.\nimport { test, expect } from '@playwright/test';\n\ntest('Interview Demo', async ({ page }) => {\n  await page.goto('/');\n  // Core pattern demonstration\n  await expect(page).toHaveTitle(/.*Playwright/);\n});"
    }
  },
  {
    "id": "s14-3",
    "section": "Interview Prep",
    "subtopic": "14.1 Core Fundamentals Q&A",
    "title": "Q3: What are browser contexts in Playwright?",
    "level": "basic",
    "why": "A BrowserContext is an isolated in-memory session (like an incognito window) created within a single Browser instance. Contexts take milliseconds to create.",
    "summary": "A BrowserContext is an isolated in-memory session (like an incognito window) created within a single Browser instance. Contexts take milliseconds to create.",
    "detail": {
      "why": "A BrowserContext is an isolated in-memory session (like an incognito window) created within a single Browser instance. Contexts take milliseconds to create.",
      "how": "Create distinct contexts via browser.newContext() for multi-user tests.",
      "when": "When explaining fast test isolation and session state reuse."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Practical implementation for Q3: What are browser contexts in Playwright?\nimport { test, expect } from '@playwright/test';\n\ntest('Interview Demo', async ({ page }) => {\n  await page.goto('/');\n  // Core pattern demonstration\n  await expect(page).toHaveTitle(/.*Playwright/);\n});"
    }
  },
  {
    "id": "s14-4",
    "section": "Interview Prep",
    "subtopic": "14.1 Core Fundamentals Q&A",
    "title": "Q4: How does Playwright achieve parallel test execution?",
    "level": "basic",
    "why": "Playwright runs test files in worker processes. Each worker launches its own browser instance or context to execute tests in parallel.",
    "summary": "Playwright runs test files in worker processes. Each worker launches its own browser instance or context to execute tests in parallel.",
    "detail": {
      "why": "Playwright runs test files in worker processes. Each worker launches its own browser instance or context to execute tests in parallel.",
      "how": "Configure workers in playwright.config.ts using workers: process.env.CI ? 2 : 4.",
      "when": "When scaling test suites in CI/CD pipelines."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Practical implementation for Q4: How does Playwright achieve parallel test execution?\nimport { test, expect } from '@playwright/test';\n\ntest('Interview Demo', async ({ page }) => {\n  await page.goto('/');\n  // Core pattern demonstration\n  await expect(page).toHaveTitle(/.*Playwright/);\n});"
    }
  },
  {
    "id": "s14-5",
    "section": "Interview Prep",
    "subtopic": "14.1 Core Fundamentals Q&A",
    "title": "Q5: Difference between page.click() and locator.click()?",
    "level": "basic",
    "why": "locator.click() uses re-evaluating locators that automatically wait and retry, whereas legacy page.click('selector') evaluates selectors statically.",
    "summary": "locator.click() uses re-evaluating locators that automatically wait and retry, whereas legacy page.click('selector') evaluates selectors statically.",
    "detail": {
      "why": "locator.click() uses re-evaluating locators that automatically wait and retry, whereas legacy page.click('selector') evaluates selectors statically.",
      "how": "Always use locator.click() for resilient element targeting.",
      "when": "When establishing coding guidelines for automation teams."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Practical implementation for Q5: Difference between page.click() and locator.click()?\nimport { test, expect } from '@playwright/test';\n\ntest('Interview Demo', async ({ page }) => {\n  await page.goto('/');\n  // Core pattern demonstration\n  await expect(page).toHaveTitle(/.*Playwright/);\n});"
    }
  },
  {
    "id": "s14-6",
    "section": "Interview Prep",
    "subtopic": "14.1 Core Fundamentals Q&A",
    "title": "Q6: What is storageState and how is it used?",
    "level": "basic",
    "why": "storageState captures cookies and localStorage from an authenticated session into a JSON file, allowing tests to bypass UI login.",
    "summary": "storageState captures cookies and localStorage from an authenticated session into a JSON file, allowing tests to bypass UI login.",
    "detail": {
      "why": "storageState captures cookies and localStorage from an authenticated session into a JSON file, allowing tests to bypass UI login.",
      "how": "Use context.storageState({ path: 'state.json' }) and reuse it in test setup.",
      "when": "When optimizing suite execution speed by avoiding repeated UI logins."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Practical implementation for Q6: What is storageState and how is it used?\nimport { test, expect } from '@playwright/test';\n\ntest('Interview Demo', async ({ page }) => {\n  await page.goto('/');\n  // Core pattern demonstration\n  await expect(page).toHaveTitle(/.*Playwright/);\n});"
    }
  },
  {
    "id": "s14-7",
    "section": "Interview Prep",
    "subtopic": "14.1 Core Fundamentals Q&A",
    "title": "Q7: Explain the role of playwright.config.ts.",
    "level": "basic",
    "why": "It serves as the central configuration file defining test directory, timeouts, retries, projects, reporters, and environment variables.",
    "summary": "It serves as the central configuration file defining test directory, timeouts, retries, projects, reporters, and environment variables.",
    "detail": {
      "why": "It serves as the central configuration file defining test directory, timeouts, retries, projects, reporters, and environment variables.",
      "how": "Export defineConfig({ testDir: './tests', ... })",
      "when": "When setting up or refactoring Playwright project architecture."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Practical implementation for Q7: Explain the role of playwright.config.ts.\nimport { test, expect } from '@playwright/test';\n\ntest('Interview Demo', async ({ page }) => {\n  await page.goto('/');\n  // Core pattern demonstration\n  await expect(page).toHaveTitle(/.*Playwright/);\n});"
    }
  },
  {
    "id": "s14-8",
    "section": "Interview Prep",
    "subtopic": "14.1 Core Fundamentals Q&A",
    "title": "Q8: What are Playwright Fixtures?",
    "level": "basic",
    "why": "Fixtures are modular setup/teardown functions that provide environment isolation and dependency injection into tests.",
    "summary": "Fixtures are modular setup/teardown functions that provide environment isolation and dependency injection into tests.",
    "detail": {
      "why": "Fixtures are modular setup/teardown functions that provide environment isolation and dependency injection into tests.",
      "how": "Define custom fixtures using test.extend<{ myFixture: Type }>.",
      "when": "When building maintainable Page Object or API utility abstractions."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Practical implementation for Q8: What are Playwright Fixtures?\nimport { test, expect } from '@playwright/test';\n\ntest('Interview Demo', async ({ page }) => {\n  await page.goto('/');\n  // Core pattern demonstration\n  await expect(page).toHaveTitle(/.*Playwright/);\n});"
    }
  },
  {
    "id": "s14-9",
    "section": "Interview Prep",
    "subtopic": "14.1 Core Fundamentals Q&A",
    "title": "Q9: How do you handle file downloads in Playwright?",
    "level": "basic",
    "why": "Use page.waitForEvent('download') alongside the action that triggers the download to receive a Download object.",
    "summary": "Use page.waitForEvent('download') alongside the action that triggers the download to receive a Download object.",
    "detail": {
      "why": "Use page.waitForEvent('download') alongside the action that triggers the download to receive a Download object.",
      "how": "const downloadPromise = page.waitForEvent('download'); await click(); const download = await downloadPromise;",
      "when": "When verifying generated PDF reports or CSV exports."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Practical implementation for Q9: How do you handle file downloads in Playwright?\nimport { test, expect } from '@playwright/test';\n\ntest('Interview Demo', async ({ page }) => {\n  await page.goto('/');\n  // Core pattern demonstration\n  await expect(page).toHaveTitle(/.*Playwright/);\n});"
    }
  },
  {
    "id": "s14-10",
    "section": "Interview Prep",
    "subtopic": "14.1 Core Fundamentals Q&A",
    "title": "Q10: Explain tracing and Trace Viewer.",
    "level": "basic",
    "why": "Tracing records DOM snapshots, console logs, network activity, and actions. Trace Viewer provides an interactive post-mortem debugging GUI.",
    "summary": "Tracing records DOM snapshots, console logs, network activity, and actions. Trace Viewer provides an interactive post-mortem debugging GUI.",
    "detail": {
      "why": "Tracing records DOM snapshots, console logs, network activity, and actions. Trace Viewer provides an interactive post-mortem debugging GUI.",
      "how": "Set trace: 'retain-on-failure' in playwright.config.ts.",
      "when": "When investigating intermittent CI test failures."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Practical implementation for Q10: Explain tracing and Trace Viewer.\nimport { test, expect } from '@playwright/test';\n\ntest('Interview Demo', async ({ page }) => {\n  await page.goto('/');\n  // Core pattern demonstration\n  await expect(page).toHaveTitle(/.*Playwright/);\n});"
    }
  },
  {
    "id": "s14-11",
    "section": "Interview Prep",
    "subtopic": "14.1 Core Fundamentals Q&A",
    "title": "Q11: How to handle Shadow DOM elements? (Level: Intermediate)",
    "level": "basic",
    "why": "Playwright pierces Shadow DOM boundaries natively without needing special selectors. Essential knowledge for technical interviews covering shadow dom testing in web components..",
    "summary": "Playwright pierces Shadow DOM boundaries natively without needing special selectors. Essential knowledge for technical interviews covering shadow dom testing in web components..",
    "detail": {
      "why": "Playwright pierces Shadow DOM boundaries natively without needing special selectors. Essential knowledge for technical interviews covering shadow dom testing in web components..",
      "how": "Use standard getByRole or CSS locators. Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Shadow DOM testing in Web Components. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q11\nimport { test, expect } from '@playwright/test';\n\ntest('Q11 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to handle Shadow DOM elements?');\n});"
    }
  },
  {
    "id": "s14-12",
    "section": "Interview Prep",
    "subtopic": "14.1 Core Fundamentals Q&A",
    "title": "Q12: Difference between toHaveText and toContainText? (Level: Intermediate)",
    "level": "basic",
    "why": "toHaveText requires exact string match, while toContainText checks for substring inclusion. Essential knowledge for technical interviews covering assertion precision in text validation..",
    "summary": "toHaveText requires exact string match, while toContainText checks for substring inclusion. Essential knowledge for technical interviews covering assertion precision in text validation..",
    "detail": {
      "why": "toHaveText requires exact string match, while toContainText checks for substring inclusion. Essential knowledge for technical interviews covering assertion precision in text validation..",
      "how": "Use toHaveText for strict equality and toContainText for partial matches. Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Assertion precision in text validation. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q12\nimport { test, expect } from '@playwright/test';\n\ntest('Q12 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: Difference between toHaveText and toContainText?');\n});"
    }
  },
  {
    "id": "s14-13",
    "section": "Interview Prep",
    "subtopic": "14.1 Core Fundamentals Q&A",
    "title": "Q13: How to intercept and abort network requests? (Level: Intermediate)",
    "level": "basic",
    "why": "Use page.route() and call route.abort() to block unwanted requests like third-party analytics. Essential knowledge for technical interviews covering optimizing speed by blocking heavy media..",
    "summary": "Use page.route() and call route.abort() to block unwanted requests like third-party analytics. Essential knowledge for technical interviews covering optimizing speed by blocking heavy media..",
    "detail": {
      "why": "Use page.route() and call route.abort() to block unwanted requests like third-party analytics. Essential knowledge for technical interviews covering optimizing speed by blocking heavy media..",
      "how": "await page.route('**/*.png', route => route.abort()); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Optimizing speed by blocking heavy media. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q13\nimport { test, expect } from '@playwright/test';\n\ntest('Q13 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to intercept and abort network requests?');\n});"
    }
  },
  {
    "id": "s14-14",
    "section": "Interview Prep",
    "subtopic": "14.1 Core Fundamentals Q&A",
    "title": "Q14: How to mock REST API responses? (Level: Intermediate)",
    "level": "basic",
    "why": "Use page.route() to fulfill requests with custom status codes and JSON payloads. Essential knowledge for technical interviews covering isolated frontend component testing..",
    "summary": "Use page.route() to fulfill requests with custom status codes and JSON payloads. Essential knowledge for technical interviews covering isolated frontend component testing..",
    "detail": {
      "why": "Use page.route() to fulfill requests with custom status codes and JSON payloads. Essential knowledge for technical interviews covering isolated frontend component testing..",
      "how": "await page.route('/api/user', route => route.fulfill({ status: 200, body: JSON.stringify({ name: 'Test' }) })); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Isolated frontend component testing. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q14\nimport { test, expect } from '@playwright/test';\n\ntest('Q14 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to mock REST API responses?');\n});"
    }
  },
  {
    "id": "s14-15",
    "section": "Interview Prep",
    "subtopic": "14.1 Core Fundamentals Q&A",
    "title": "Q15: What is page.evaluate() and when to use it? (Level: Intermediate)",
    "level": "basic",
    "why": "Executes JavaScript directly inside the browser DOM context. Essential knowledge for technical interviews covering accessing browser global variables or dom apis..",
    "summary": "Executes JavaScript directly inside the browser DOM context. Essential knowledge for technical interviews covering accessing browser global variables or dom apis..",
    "detail": {
      "why": "Executes JavaScript directly inside the browser DOM context. Essential knowledge for technical interviews covering accessing browser global variables or dom apis..",
      "how": "const title = await page.evaluate(() => document.title); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Accessing browser global variables or DOM APIs. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q15\nimport { test, expect } from '@playwright/test';\n\ntest('Q15 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: What is page.evaluate() and when to use it?');\n});"
    }
  },
  {
    "id": "s14-16",
    "section": "Interview Prep",
    "subtopic": "14.1 Core Fundamentals Q&A",
    "title": "Q16: How to test multi-tab / popup workflows? (Level: Intermediate)",
    "level": "basic",
    "why": "Listen for the 'popup' event on page or context to obtain reference to new tabs. Essential knowledge for technical interviews covering multi-tab user journey verification..",
    "summary": "Listen for the 'popup' event on page or context to obtain reference to new tabs. Essential knowledge for technical interviews covering multi-tab user journey verification..",
    "detail": {
      "why": "Listen for the 'popup' event on page or context to obtain reference to new tabs. Essential knowledge for technical interviews covering multi-tab user journey verification..",
      "how": "const [popup] = await Promise.all([page.waitForEvent('popup'), page.getByRole('link').click()]); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Multi-tab user journey verification. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q16\nimport { test, expect } from '@playwright/test';\n\ntest('Q16 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to test multi-tab / popup workflows?');\n});"
    }
  },
  {
    "id": "s14-17",
    "section": "Interview Prep",
    "subtopic": "14.1 Core Fundamentals Q&A",
    "title": "Q17: Explain Visual Comparison in Playwright. (Level: Intermediate)",
    "level": "basic",
    "why": "Compares current screenshot against baseline golden images using pixel diffing algorithms. Essential knowledge for technical interviews covering visual regression testing in ui components..",
    "summary": "Compares current screenshot against baseline golden images using pixel diffing algorithms. Essential knowledge for technical interviews covering visual regression testing in ui components..",
    "detail": {
      "why": "Compares current screenshot against baseline golden images using pixel diffing algorithms. Essential knowledge for technical interviews covering visual regression testing in ui components..",
      "how": "await expect(page).toHaveScreenshot('dashboard.png'); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Visual regression testing in UI components. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q17\nimport { test, expect } from '@playwright/test';\n\ntest('Q17 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: Explain Visual Comparison in Playwright.');\n});"
    }
  },
  {
    "id": "s14-18",
    "section": "Interview Prep",
    "subtopic": "14.1 Core Fundamentals Q&A",
    "title": "Q18: How to handle basic HTTP auth popups? (Level: Intermediate)",
    "level": "basic",
    "why": "Pass HTTP credentials in context configuration or URL. Essential knowledge for technical interviews covering testing environments behind basic auth..",
    "summary": "Pass HTTP credentials in context configuration or URL. Essential knowledge for technical interviews covering testing environments behind basic auth..",
    "detail": {
      "why": "Pass HTTP credentials in context configuration or URL. Essential knowledge for technical interviews covering testing environments behind basic auth..",
      "how": "const context = await browser.newContext({ httpCredentials: { username: 'admin', password: 'secret' } }); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Testing environments behind basic auth. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q18\nimport { test, expect } from '@playwright/test';\n\ntest('Q18 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to handle basic HTTP auth popups?');\n});"
    }
  },
  {
    "id": "s14-19",
    "section": "Interview Prep",
    "subtopic": "14.1 Core Fundamentals Q&A",
    "title": "Q19: What is the difference between page.waitForSelector and locator.waitFor? (Level: Intermediate)",
    "level": "basic",
    "why": "locator.waitFor uses auto-retrying locators while page.waitForSelector is legacy. Essential knowledge for technical interviews covering waiting for dynamic dom state transitions..",
    "summary": "locator.waitFor uses auto-retrying locators while page.waitForSelector is legacy. Essential knowledge for technical interviews covering waiting for dynamic dom state transitions..",
    "detail": {
      "why": "locator.waitFor uses auto-retrying locators while page.waitForSelector is legacy. Essential knowledge for technical interviews covering waiting for dynamic dom state transitions..",
      "how": "Use await locator.waitFor({ state: 'attached' }). Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Waiting for dynamic DOM state transitions. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q19\nimport { test, expect } from '@playwright/test';\n\ntest('Q19 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: What is the difference between page.waitForSelector and locator.waitFor?');\n});"
    }
  },
  {
    "id": "s14-20",
    "section": "Interview Prep",
    "subtopic": "14.1 Core Fundamentals Q&A",
    "title": "Q20: How to run Playwright tests in Docker? (Level: Intermediate)",
    "level": "basic",
    "why": "Microsoft provides official Docker images (mcr.microsoft.com/playwright:v1.40.0-jammy) preloaded with browsers and dependencies. Essential knowledge for technical interviews covering reproducible ci environments across platforms..",
    "summary": "Microsoft provides official Docker images (mcr.microsoft.com/playwright:v1.40.0-jammy) preloaded with browsers and dependencies. Essential knowledge for technical interviews covering reproducible ci environments across platforms..",
    "detail": {
      "why": "Microsoft provides official Docker images (mcr.microsoft.com/playwright:v1.40.0-jammy) preloaded with browsers and dependencies. Essential knowledge for technical interviews covering reproducible ci environments across platforms..",
      "how": "docker run -v $PWD:/work -w /work mcr.microsoft.com/playwright:v1.40.0-jammy npx playwright test Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Reproducible CI environments across platforms. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q20\nimport { test, expect } from '@playwright/test';\n\ntest('Q20 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to run Playwright tests in Docker?');\n});"
    }
  },
  {
    "id": "s14-21",
    "section": "Interview Prep",
    "subtopic": "14.1 Core Fundamentals Q&A",
    "title": "Q21: How to handle Shadow DOM elements? (Level: Intermediate)",
    "level": "basic",
    "why": "Playwright pierces Shadow DOM boundaries natively without needing special selectors. Essential knowledge for technical interviews covering shadow dom testing in web components..",
    "summary": "Playwright pierces Shadow DOM boundaries natively without needing special selectors. Essential knowledge for technical interviews covering shadow dom testing in web components..",
    "detail": {
      "why": "Playwright pierces Shadow DOM boundaries natively without needing special selectors. Essential knowledge for technical interviews covering shadow dom testing in web components..",
      "how": "Use standard getByRole or CSS locators. Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Shadow DOM testing in Web Components. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q21\nimport { test, expect } from '@playwright/test';\n\ntest('Q21 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to handle Shadow DOM elements?');\n});"
    }
  },
  {
    "id": "s14-22",
    "section": "Interview Prep",
    "subtopic": "14.1 Core Fundamentals Q&A",
    "title": "Q22: Difference between toHaveText and toContainText? (Level: Intermediate)",
    "level": "basic",
    "why": "toHaveText requires exact string match, while toContainText checks for substring inclusion. Essential knowledge for technical interviews covering assertion precision in text validation..",
    "summary": "toHaveText requires exact string match, while toContainText checks for substring inclusion. Essential knowledge for technical interviews covering assertion precision in text validation..",
    "detail": {
      "why": "toHaveText requires exact string match, while toContainText checks for substring inclusion. Essential knowledge for technical interviews covering assertion precision in text validation..",
      "how": "Use toHaveText for strict equality and toContainText for partial matches. Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Assertion precision in text validation. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q22\nimport { test, expect } from '@playwright/test';\n\ntest('Q22 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: Difference between toHaveText and toContainText?');\n});"
    }
  },
  {
    "id": "s14-23",
    "section": "Interview Prep",
    "subtopic": "14.1 Core Fundamentals Q&A",
    "title": "Q23: How to intercept and abort network requests? (Level: Intermediate)",
    "level": "basic",
    "why": "Use page.route() and call route.abort() to block unwanted requests like third-party analytics. Essential knowledge for technical interviews covering optimizing speed by blocking heavy media..",
    "summary": "Use page.route() and call route.abort() to block unwanted requests like third-party analytics. Essential knowledge for technical interviews covering optimizing speed by blocking heavy media..",
    "detail": {
      "why": "Use page.route() and call route.abort() to block unwanted requests like third-party analytics. Essential knowledge for technical interviews covering optimizing speed by blocking heavy media..",
      "how": "await page.route('**/*.png', route => route.abort()); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Optimizing speed by blocking heavy media. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q23\nimport { test, expect } from '@playwright/test';\n\ntest('Q23 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to intercept and abort network requests?');\n});"
    }
  },
  {
    "id": "s14-24",
    "section": "Interview Prep",
    "subtopic": "14.1 Core Fundamentals Q&A",
    "title": "Q24: How to mock REST API responses? (Level: Intermediate)",
    "level": "basic",
    "why": "Use page.route() to fulfill requests with custom status codes and JSON payloads. Essential knowledge for technical interviews covering isolated frontend component testing..",
    "summary": "Use page.route() to fulfill requests with custom status codes and JSON payloads. Essential knowledge for technical interviews covering isolated frontend component testing..",
    "detail": {
      "why": "Use page.route() to fulfill requests with custom status codes and JSON payloads. Essential knowledge for technical interviews covering isolated frontend component testing..",
      "how": "await page.route('/api/user', route => route.fulfill({ status: 200, body: JSON.stringify({ name: 'Test' }) })); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Isolated frontend component testing. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q24\nimport { test, expect } from '@playwright/test';\n\ntest('Q24 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to mock REST API responses?');\n});"
    }
  },
  {
    "id": "s14-25",
    "section": "Interview Prep",
    "subtopic": "14.1 Core Fundamentals Q&A",
    "title": "Q25: What is page.evaluate() and when to use it? (Level: Intermediate)",
    "level": "basic",
    "why": "Executes JavaScript directly inside the browser DOM context. Essential knowledge for technical interviews covering accessing browser global variables or dom apis..",
    "summary": "Executes JavaScript directly inside the browser DOM context. Essential knowledge for technical interviews covering accessing browser global variables or dom apis..",
    "detail": {
      "why": "Executes JavaScript directly inside the browser DOM context. Essential knowledge for technical interviews covering accessing browser global variables or dom apis..",
      "how": "const title = await page.evaluate(() => document.title); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Accessing browser global variables or DOM APIs. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q25\nimport { test, expect } from '@playwright/test';\n\ntest('Q25 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: What is page.evaluate() and when to use it?');\n});"
    }
  },
  {
    "id": "s14-26",
    "section": "Interview Prep",
    "subtopic": "14.1 Core Fundamentals Q&A",
    "title": "Q26: How to test multi-tab / popup workflows? (Level: Intermediate)",
    "level": "basic",
    "why": "Listen for the 'popup' event on page or context to obtain reference to new tabs. Essential knowledge for technical interviews covering multi-tab user journey verification..",
    "summary": "Listen for the 'popup' event on page or context to obtain reference to new tabs. Essential knowledge for technical interviews covering multi-tab user journey verification..",
    "detail": {
      "why": "Listen for the 'popup' event on page or context to obtain reference to new tabs. Essential knowledge for technical interviews covering multi-tab user journey verification..",
      "how": "const [popup] = await Promise.all([page.waitForEvent('popup'), page.getByRole('link').click()]); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Multi-tab user journey verification. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q26\nimport { test, expect } from '@playwright/test';\n\ntest('Q26 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to test multi-tab / popup workflows?');\n});"
    }
  },
  {
    "id": "s14-27",
    "section": "Interview Prep",
    "subtopic": "14.1 Core Fundamentals Q&A",
    "title": "Q27: Explain Visual Comparison in Playwright. (Level: Intermediate)",
    "level": "basic",
    "why": "Compares current screenshot against baseline golden images using pixel diffing algorithms. Essential knowledge for technical interviews covering visual regression testing in ui components..",
    "summary": "Compares current screenshot against baseline golden images using pixel diffing algorithms. Essential knowledge for technical interviews covering visual regression testing in ui components..",
    "detail": {
      "why": "Compares current screenshot against baseline golden images using pixel diffing algorithms. Essential knowledge for technical interviews covering visual regression testing in ui components..",
      "how": "await expect(page).toHaveScreenshot('dashboard.png'); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Visual regression testing in UI components. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q27\nimport { test, expect } from '@playwright/test';\n\ntest('Q27 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: Explain Visual Comparison in Playwright.');\n});"
    }
  },
  {
    "id": "s14-28",
    "section": "Interview Prep",
    "subtopic": "14.1 Core Fundamentals Q&A",
    "title": "Q28: How to handle basic HTTP auth popups? (Level: Intermediate)",
    "level": "basic",
    "why": "Pass HTTP credentials in context configuration or URL. Essential knowledge for technical interviews covering testing environments behind basic auth..",
    "summary": "Pass HTTP credentials in context configuration or URL. Essential knowledge for technical interviews covering testing environments behind basic auth..",
    "detail": {
      "why": "Pass HTTP credentials in context configuration or URL. Essential knowledge for technical interviews covering testing environments behind basic auth..",
      "how": "const context = await browser.newContext({ httpCredentials: { username: 'admin', password: 'secret' } }); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Testing environments behind basic auth. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q28\nimport { test, expect } from '@playwright/test';\n\ntest('Q28 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to handle basic HTTP auth popups?');\n});"
    }
  },
  {
    "id": "s14-29",
    "section": "Interview Prep",
    "subtopic": "14.1 Core Fundamentals Q&A",
    "title": "Q29: What is the difference between page.waitForSelector and locator.waitFor? (Level: Intermediate)",
    "level": "basic",
    "why": "locator.waitFor uses auto-retrying locators while page.waitForSelector is legacy. Essential knowledge for technical interviews covering waiting for dynamic dom state transitions..",
    "summary": "locator.waitFor uses auto-retrying locators while page.waitForSelector is legacy. Essential knowledge for technical interviews covering waiting for dynamic dom state transitions..",
    "detail": {
      "why": "locator.waitFor uses auto-retrying locators while page.waitForSelector is legacy. Essential knowledge for technical interviews covering waiting for dynamic dom state transitions..",
      "how": "Use await locator.waitFor({ state: 'attached' }). Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Waiting for dynamic DOM state transitions. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q29\nimport { test, expect } from '@playwright/test';\n\ntest('Q29 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: What is the difference between page.waitForSelector and locator.waitFor?');\n});"
    }
  },
  {
    "id": "s14-30",
    "section": "Interview Prep",
    "subtopic": "14.1 Core Fundamentals Q&A",
    "title": "Q30: How to run Playwright tests in Docker? (Level: Intermediate)",
    "level": "basic",
    "why": "Microsoft provides official Docker images (mcr.microsoft.com/playwright:v1.40.0-jammy) preloaded with browsers and dependencies. Essential knowledge for technical interviews covering reproducible ci environments across platforms..",
    "summary": "Microsoft provides official Docker images (mcr.microsoft.com/playwright:v1.40.0-jammy) preloaded with browsers and dependencies. Essential knowledge for technical interviews covering reproducible ci environments across platforms..",
    "detail": {
      "why": "Microsoft provides official Docker images (mcr.microsoft.com/playwright:v1.40.0-jammy) preloaded with browsers and dependencies. Essential knowledge for technical interviews covering reproducible ci environments across platforms..",
      "how": "docker run -v $PWD:/work -w /work mcr.microsoft.com/playwright:v1.40.0-jammy npx playwright test Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Reproducible CI environments across platforms. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q30\nimport { test, expect } from '@playwright/test';\n\ntest('Q30 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to run Playwright tests in Docker?');\n});"
    }
  },
  {
    "id": "s14-31",
    "section": "Interview Prep",
    "subtopic": "14.1 Core Fundamentals Q&A",
    "title": "Q31: How to handle Shadow DOM elements? (Level: Intermediate)",
    "level": "inter",
    "why": "Playwright pierces Shadow DOM boundaries natively without needing special selectors. Essential knowledge for technical interviews covering shadow dom testing in web components..",
    "summary": "Playwright pierces Shadow DOM boundaries natively without needing special selectors. Essential knowledge for technical interviews covering shadow dom testing in web components..",
    "detail": {
      "why": "Playwright pierces Shadow DOM boundaries natively without needing special selectors. Essential knowledge for technical interviews covering shadow dom testing in web components..",
      "how": "Use standard getByRole or CSS locators. Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Shadow DOM testing in Web Components. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q31\nimport { test, expect } from '@playwright/test';\n\ntest('Q31 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to handle Shadow DOM elements?');\n});"
    }
  },
  {
    "id": "s14-32",
    "section": "Interview Prep",
    "subtopic": "14.1 Core Fundamentals Q&A",
    "title": "Q32: Difference between toHaveText and toContainText? (Level: Intermediate)",
    "level": "inter",
    "why": "toHaveText requires exact string match, while toContainText checks for substring inclusion. Essential knowledge for technical interviews covering assertion precision in text validation..",
    "summary": "toHaveText requires exact string match, while toContainText checks for substring inclusion. Essential knowledge for technical interviews covering assertion precision in text validation..",
    "detail": {
      "why": "toHaveText requires exact string match, while toContainText checks for substring inclusion. Essential knowledge for technical interviews covering assertion precision in text validation..",
      "how": "Use toHaveText for strict equality and toContainText for partial matches. Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Assertion precision in text validation. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q32\nimport { test, expect } from '@playwright/test';\n\ntest('Q32 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: Difference between toHaveText and toContainText?');\n});"
    }
  },
  {
    "id": "s14-33",
    "section": "Interview Prep",
    "subtopic": "14.1 Core Fundamentals Q&A",
    "title": "Q33: How to intercept and abort network requests? (Level: Intermediate)",
    "level": "inter",
    "why": "Use page.route() and call route.abort() to block unwanted requests like third-party analytics. Essential knowledge for technical interviews covering optimizing speed by blocking heavy media..",
    "summary": "Use page.route() and call route.abort() to block unwanted requests like third-party analytics. Essential knowledge for technical interviews covering optimizing speed by blocking heavy media..",
    "detail": {
      "why": "Use page.route() and call route.abort() to block unwanted requests like third-party analytics. Essential knowledge for technical interviews covering optimizing speed by blocking heavy media..",
      "how": "await page.route('**/*.png', route => route.abort()); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Optimizing speed by blocking heavy media. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q33\nimport { test, expect } from '@playwright/test';\n\ntest('Q33 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to intercept and abort network requests?');\n});"
    }
  },
  {
    "id": "s14-34",
    "section": "Interview Prep",
    "subtopic": "14.1 Core Fundamentals Q&A",
    "title": "Q34: How to mock REST API responses? (Level: Intermediate)",
    "level": "inter",
    "why": "Use page.route() to fulfill requests with custom status codes and JSON payloads. Essential knowledge for technical interviews covering isolated frontend component testing..",
    "summary": "Use page.route() to fulfill requests with custom status codes and JSON payloads. Essential knowledge for technical interviews covering isolated frontend component testing..",
    "detail": {
      "why": "Use page.route() to fulfill requests with custom status codes and JSON payloads. Essential knowledge for technical interviews covering isolated frontend component testing..",
      "how": "await page.route('/api/user', route => route.fulfill({ status: 200, body: JSON.stringify({ name: 'Test' }) })); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Isolated frontend component testing. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q34\nimport { test, expect } from '@playwright/test';\n\ntest('Q34 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to mock REST API responses?');\n});"
    }
  },
  {
    "id": "s14-35",
    "section": "Interview Prep",
    "subtopic": "14.1 Core Fundamentals Q&A",
    "title": "Q35: What is page.evaluate() and when to use it? (Level: Intermediate)",
    "level": "inter",
    "why": "Executes JavaScript directly inside the browser DOM context. Essential knowledge for technical interviews covering accessing browser global variables or dom apis..",
    "summary": "Executes JavaScript directly inside the browser DOM context. Essential knowledge for technical interviews covering accessing browser global variables or dom apis..",
    "detail": {
      "why": "Executes JavaScript directly inside the browser DOM context. Essential knowledge for technical interviews covering accessing browser global variables or dom apis..",
      "how": "const title = await page.evaluate(() => document.title); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Accessing browser global variables or DOM APIs. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q35\nimport { test, expect } from '@playwright/test';\n\ntest('Q35 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: What is page.evaluate() and when to use it?');\n});"
    }
  },
  {
    "id": "s14-36",
    "section": "Interview Prep",
    "subtopic": "14.1 Core Fundamentals Q&A",
    "title": "Q36: How to test multi-tab / popup workflows? (Level: Intermediate)",
    "level": "inter",
    "why": "Listen for the 'popup' event on page or context to obtain reference to new tabs. Essential knowledge for technical interviews covering multi-tab user journey verification..",
    "summary": "Listen for the 'popup' event on page or context to obtain reference to new tabs. Essential knowledge for technical interviews covering multi-tab user journey verification..",
    "detail": {
      "why": "Listen for the 'popup' event on page or context to obtain reference to new tabs. Essential knowledge for technical interviews covering multi-tab user journey verification..",
      "how": "const [popup] = await Promise.all([page.waitForEvent('popup'), page.getByRole('link').click()]); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Multi-tab user journey verification. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q36\nimport { test, expect } from '@playwright/test';\n\ntest('Q36 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to test multi-tab / popup workflows?');\n});"
    }
  },
  {
    "id": "s14-37",
    "section": "Interview Prep",
    "subtopic": "14.1 Core Fundamentals Q&A",
    "title": "Q37: Explain Visual Comparison in Playwright. (Level: Intermediate)",
    "level": "inter",
    "why": "Compares current screenshot against baseline golden images using pixel diffing algorithms. Essential knowledge for technical interviews covering visual regression testing in ui components..",
    "summary": "Compares current screenshot against baseline golden images using pixel diffing algorithms. Essential knowledge for technical interviews covering visual regression testing in ui components..",
    "detail": {
      "why": "Compares current screenshot against baseline golden images using pixel diffing algorithms. Essential knowledge for technical interviews covering visual regression testing in ui components..",
      "how": "await expect(page).toHaveScreenshot('dashboard.png'); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Visual regression testing in UI components. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q37\nimport { test, expect } from '@playwright/test';\n\ntest('Q37 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: Explain Visual Comparison in Playwright.');\n});"
    }
  },
  {
    "id": "s14-38",
    "section": "Interview Prep",
    "subtopic": "14.1 Core Fundamentals Q&A",
    "title": "Q38: How to handle basic HTTP auth popups? (Level: Intermediate)",
    "level": "inter",
    "why": "Pass HTTP credentials in context configuration or URL. Essential knowledge for technical interviews covering testing environments behind basic auth..",
    "summary": "Pass HTTP credentials in context configuration or URL. Essential knowledge for technical interviews covering testing environments behind basic auth..",
    "detail": {
      "why": "Pass HTTP credentials in context configuration or URL. Essential knowledge for technical interviews covering testing environments behind basic auth..",
      "how": "const context = await browser.newContext({ httpCredentials: { username: 'admin', password: 'secret' } }); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Testing environments behind basic auth. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q38\nimport { test, expect } from '@playwright/test';\n\ntest('Q38 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to handle basic HTTP auth popups?');\n});"
    }
  },
  {
    "id": "s14-39",
    "section": "Interview Prep",
    "subtopic": "14.1 Core Fundamentals Q&A",
    "title": "Q39: What is the difference between page.waitForSelector and locator.waitFor? (Level: Intermediate)",
    "level": "inter",
    "why": "locator.waitFor uses auto-retrying locators while page.waitForSelector is legacy. Essential knowledge for technical interviews covering waiting for dynamic dom state transitions..",
    "summary": "locator.waitFor uses auto-retrying locators while page.waitForSelector is legacy. Essential knowledge for technical interviews covering waiting for dynamic dom state transitions..",
    "detail": {
      "why": "locator.waitFor uses auto-retrying locators while page.waitForSelector is legacy. Essential knowledge for technical interviews covering waiting for dynamic dom state transitions..",
      "how": "Use await locator.waitFor({ state: 'attached' }). Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Waiting for dynamic DOM state transitions. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q39\nimport { test, expect } from '@playwright/test';\n\ntest('Q39 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: What is the difference between page.waitForSelector and locator.waitFor?');\n});"
    }
  },
  {
    "id": "s14-40",
    "section": "Interview Prep",
    "subtopic": "14.1 Core Fundamentals Q&A",
    "title": "Q40: How to run Playwright tests in Docker? (Level: Intermediate)",
    "level": "inter",
    "why": "Microsoft provides official Docker images (mcr.microsoft.com/playwright:v1.40.0-jammy) preloaded with browsers and dependencies. Essential knowledge for technical interviews covering reproducible ci environments across platforms..",
    "summary": "Microsoft provides official Docker images (mcr.microsoft.com/playwright:v1.40.0-jammy) preloaded with browsers and dependencies. Essential knowledge for technical interviews covering reproducible ci environments across platforms..",
    "detail": {
      "why": "Microsoft provides official Docker images (mcr.microsoft.com/playwright:v1.40.0-jammy) preloaded with browsers and dependencies. Essential knowledge for technical interviews covering reproducible ci environments across platforms..",
      "how": "docker run -v $PWD:/work -w /work mcr.microsoft.com/playwright:v1.40.0-jammy npx playwright test Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Reproducible CI environments across platforms. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q40\nimport { test, expect } from '@playwright/test';\n\ntest('Q40 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to run Playwright tests in Docker?');\n});"
    }
  },
  {
    "id": "s14-41",
    "section": "Interview Prep",
    "subtopic": "14.1 Core Fundamentals Q&A",
    "title": "Q41: How to handle Shadow DOM elements? (Level: Intermediate)",
    "level": "inter",
    "why": "Playwright pierces Shadow DOM boundaries natively without needing special selectors. Essential knowledge for technical interviews covering shadow dom testing in web components..",
    "summary": "Playwright pierces Shadow DOM boundaries natively without needing special selectors. Essential knowledge for technical interviews covering shadow dom testing in web components..",
    "detail": {
      "why": "Playwright pierces Shadow DOM boundaries natively without needing special selectors. Essential knowledge for technical interviews covering shadow dom testing in web components..",
      "how": "Use standard getByRole or CSS locators. Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Shadow DOM testing in Web Components. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q41\nimport { test, expect } from '@playwright/test';\n\ntest('Q41 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to handle Shadow DOM elements?');\n});"
    }
  },
  {
    "id": "s14-42",
    "section": "Interview Prep",
    "subtopic": "14.1 Core Fundamentals Q&A",
    "title": "Q42: Difference between toHaveText and toContainText? (Level: Intermediate)",
    "level": "inter",
    "why": "toHaveText requires exact string match, while toContainText checks for substring inclusion. Essential knowledge for technical interviews covering assertion precision in text validation..",
    "summary": "toHaveText requires exact string match, while toContainText checks for substring inclusion. Essential knowledge for technical interviews covering assertion precision in text validation..",
    "detail": {
      "why": "toHaveText requires exact string match, while toContainText checks for substring inclusion. Essential knowledge for technical interviews covering assertion precision in text validation..",
      "how": "Use toHaveText for strict equality and toContainText for partial matches. Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Assertion precision in text validation. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q42\nimport { test, expect } from '@playwright/test';\n\ntest('Q42 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: Difference between toHaveText and toContainText?');\n});"
    }
  },
  {
    "id": "s14-43",
    "section": "Interview Prep",
    "subtopic": "14.1 Core Fundamentals Q&A",
    "title": "Q43: How to intercept and abort network requests? (Level: Intermediate)",
    "level": "inter",
    "why": "Use page.route() and call route.abort() to block unwanted requests like third-party analytics. Essential knowledge for technical interviews covering optimizing speed by blocking heavy media..",
    "summary": "Use page.route() and call route.abort() to block unwanted requests like third-party analytics. Essential knowledge for technical interviews covering optimizing speed by blocking heavy media..",
    "detail": {
      "why": "Use page.route() and call route.abort() to block unwanted requests like third-party analytics. Essential knowledge for technical interviews covering optimizing speed by blocking heavy media..",
      "how": "await page.route('**/*.png', route => route.abort()); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Optimizing speed by blocking heavy media. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q43\nimport { test, expect } from '@playwright/test';\n\ntest('Q43 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to intercept and abort network requests?');\n});"
    }
  },
  {
    "id": "s14-44",
    "section": "Interview Prep",
    "subtopic": "14.1 Core Fundamentals Q&A",
    "title": "Q44: How to mock REST API responses? (Level: Intermediate)",
    "level": "inter",
    "why": "Use page.route() to fulfill requests with custom status codes and JSON payloads. Essential knowledge for technical interviews covering isolated frontend component testing..",
    "summary": "Use page.route() to fulfill requests with custom status codes and JSON payloads. Essential knowledge for technical interviews covering isolated frontend component testing..",
    "detail": {
      "why": "Use page.route() to fulfill requests with custom status codes and JSON payloads. Essential knowledge for technical interviews covering isolated frontend component testing..",
      "how": "await page.route('/api/user', route => route.fulfill({ status: 200, body: JSON.stringify({ name: 'Test' }) })); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Isolated frontend component testing. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q44\nimport { test, expect } from '@playwright/test';\n\ntest('Q44 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to mock REST API responses?');\n});"
    }
  },
  {
    "id": "s14-45",
    "section": "Interview Prep",
    "subtopic": "14.1 Core Fundamentals Q&A",
    "title": "Q45: What is page.evaluate() and when to use it? (Level: Intermediate)",
    "level": "inter",
    "why": "Executes JavaScript directly inside the browser DOM context. Essential knowledge for technical interviews covering accessing browser global variables or dom apis..",
    "summary": "Executes JavaScript directly inside the browser DOM context. Essential knowledge for technical interviews covering accessing browser global variables or dom apis..",
    "detail": {
      "why": "Executes JavaScript directly inside the browser DOM context. Essential knowledge for technical interviews covering accessing browser global variables or dom apis..",
      "how": "const title = await page.evaluate(() => document.title); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Accessing browser global variables or DOM APIs. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q45\nimport { test, expect } from '@playwright/test';\n\ntest('Q45 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: What is page.evaluate() and when to use it?');\n});"
    }
  },
  {
    "id": "s14-46",
    "section": "Interview Prep",
    "subtopic": "14.1 Core Fundamentals Q&A",
    "title": "Q46: How to test multi-tab / popup workflows? (Level: Intermediate)",
    "level": "inter",
    "why": "Listen for the 'popup' event on page or context to obtain reference to new tabs. Essential knowledge for technical interviews covering multi-tab user journey verification..",
    "summary": "Listen for the 'popup' event on page or context to obtain reference to new tabs. Essential knowledge for technical interviews covering multi-tab user journey verification..",
    "detail": {
      "why": "Listen for the 'popup' event on page or context to obtain reference to new tabs. Essential knowledge for technical interviews covering multi-tab user journey verification..",
      "how": "const [popup] = await Promise.all([page.waitForEvent('popup'), page.getByRole('link').click()]); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Multi-tab user journey verification. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q46\nimport { test, expect } from '@playwright/test';\n\ntest('Q46 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to test multi-tab / popup workflows?');\n});"
    }
  },
  {
    "id": "s14-47",
    "section": "Interview Prep",
    "subtopic": "14.1 Core Fundamentals Q&A",
    "title": "Q47: Explain Visual Comparison in Playwright. (Level: Intermediate)",
    "level": "inter",
    "why": "Compares current screenshot against baseline golden images using pixel diffing algorithms. Essential knowledge for technical interviews covering visual regression testing in ui components..",
    "summary": "Compares current screenshot against baseline golden images using pixel diffing algorithms. Essential knowledge for technical interviews covering visual regression testing in ui components..",
    "detail": {
      "why": "Compares current screenshot against baseline golden images using pixel diffing algorithms. Essential knowledge for technical interviews covering visual regression testing in ui components..",
      "how": "await expect(page).toHaveScreenshot('dashboard.png'); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Visual regression testing in UI components. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q47\nimport { test, expect } from '@playwright/test';\n\ntest('Q47 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: Explain Visual Comparison in Playwright.');\n});"
    }
  },
  {
    "id": "s14-48",
    "section": "Interview Prep",
    "subtopic": "14.1 Core Fundamentals Q&A",
    "title": "Q48: How to handle basic HTTP auth popups? (Level: Intermediate)",
    "level": "inter",
    "why": "Pass HTTP credentials in context configuration or URL. Essential knowledge for technical interviews covering testing environments behind basic auth..",
    "summary": "Pass HTTP credentials in context configuration or URL. Essential knowledge for technical interviews covering testing environments behind basic auth..",
    "detail": {
      "why": "Pass HTTP credentials in context configuration or URL. Essential knowledge for technical interviews covering testing environments behind basic auth..",
      "how": "const context = await browser.newContext({ httpCredentials: { username: 'admin', password: 'secret' } }); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Testing environments behind basic auth. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q48\nimport { test, expect } from '@playwright/test';\n\ntest('Q48 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to handle basic HTTP auth popups?');\n});"
    }
  },
  {
    "id": "s14-49",
    "section": "Interview Prep",
    "subtopic": "14.1 Core Fundamentals Q&A",
    "title": "Q49: What is the difference between page.waitForSelector and locator.waitFor? (Level: Intermediate)",
    "level": "inter",
    "why": "locator.waitFor uses auto-retrying locators while page.waitForSelector is legacy. Essential knowledge for technical interviews covering waiting for dynamic dom state transitions..",
    "summary": "locator.waitFor uses auto-retrying locators while page.waitForSelector is legacy. Essential knowledge for technical interviews covering waiting for dynamic dom state transitions..",
    "detail": {
      "why": "locator.waitFor uses auto-retrying locators while page.waitForSelector is legacy. Essential knowledge for technical interviews covering waiting for dynamic dom state transitions..",
      "how": "Use await locator.waitFor({ state: 'attached' }). Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Waiting for dynamic DOM state transitions. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q49\nimport { test, expect } from '@playwright/test';\n\ntest('Q49 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: What is the difference between page.waitForSelector and locator.waitFor?');\n});"
    }
  },
  {
    "id": "s14-50",
    "section": "Interview Prep",
    "subtopic": "14.1 Core Fundamentals Q&A",
    "title": "Q50: How to run Playwright tests in Docker? (Level: Intermediate)",
    "level": "inter",
    "why": "Microsoft provides official Docker images (mcr.microsoft.com/playwright:v1.40.0-jammy) preloaded with browsers and dependencies. Essential knowledge for technical interviews covering reproducible ci environments across platforms..",
    "summary": "Microsoft provides official Docker images (mcr.microsoft.com/playwright:v1.40.0-jammy) preloaded with browsers and dependencies. Essential knowledge for technical interviews covering reproducible ci environments across platforms..",
    "detail": {
      "why": "Microsoft provides official Docker images (mcr.microsoft.com/playwright:v1.40.0-jammy) preloaded with browsers and dependencies. Essential knowledge for technical interviews covering reproducible ci environments across platforms..",
      "how": "docker run -v $PWD:/work -w /work mcr.microsoft.com/playwright:v1.40.0-jammy npx playwright test Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Reproducible CI environments across platforms. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q50\nimport { test, expect } from '@playwright/test';\n\ntest('Q50 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to run Playwright tests in Docker?');\n});"
    }
  },
  {
    "id": "s14-51",
    "section": "Interview Prep",
    "subtopic": "14.2 Advanced Architecture Q&A",
    "title": "Q51: How to handle Shadow DOM elements? (Level: Intermediate)",
    "level": "inter",
    "why": "Playwright pierces Shadow DOM boundaries natively without needing special selectors. Essential knowledge for technical interviews covering shadow dom testing in web components..",
    "summary": "Playwright pierces Shadow DOM boundaries natively without needing special selectors. Essential knowledge for technical interviews covering shadow dom testing in web components..",
    "detail": {
      "why": "Playwright pierces Shadow DOM boundaries natively without needing special selectors. Essential knowledge for technical interviews covering shadow dom testing in web components..",
      "how": "Use standard getByRole or CSS locators. Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Shadow DOM testing in Web Components. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q51\nimport { test, expect } from '@playwright/test';\n\ntest('Q51 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to handle Shadow DOM elements?');\n});"
    }
  },
  {
    "id": "s14-52",
    "section": "Interview Prep",
    "subtopic": "14.2 Advanced Architecture Q&A",
    "title": "Q52: Difference between toHaveText and toContainText? (Level: Intermediate)",
    "level": "inter",
    "why": "toHaveText requires exact string match, while toContainText checks for substring inclusion. Essential knowledge for technical interviews covering assertion precision in text validation..",
    "summary": "toHaveText requires exact string match, while toContainText checks for substring inclusion. Essential knowledge for technical interviews covering assertion precision in text validation..",
    "detail": {
      "why": "toHaveText requires exact string match, while toContainText checks for substring inclusion. Essential knowledge for technical interviews covering assertion precision in text validation..",
      "how": "Use toHaveText for strict equality and toContainText for partial matches. Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Assertion precision in text validation. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q52\nimport { test, expect } from '@playwright/test';\n\ntest('Q52 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: Difference between toHaveText and toContainText?');\n});"
    }
  },
  {
    "id": "s14-53",
    "section": "Interview Prep",
    "subtopic": "14.2 Advanced Architecture Q&A",
    "title": "Q53: How to intercept and abort network requests? (Level: Intermediate)",
    "level": "inter",
    "why": "Use page.route() and call route.abort() to block unwanted requests like third-party analytics. Essential knowledge for technical interviews covering optimizing speed by blocking heavy media..",
    "summary": "Use page.route() and call route.abort() to block unwanted requests like third-party analytics. Essential knowledge for technical interviews covering optimizing speed by blocking heavy media..",
    "detail": {
      "why": "Use page.route() and call route.abort() to block unwanted requests like third-party analytics. Essential knowledge for technical interviews covering optimizing speed by blocking heavy media..",
      "how": "await page.route('**/*.png', route => route.abort()); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Optimizing speed by blocking heavy media. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q53\nimport { test, expect } from '@playwright/test';\n\ntest('Q53 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to intercept and abort network requests?');\n});"
    }
  },
  {
    "id": "s14-54",
    "section": "Interview Prep",
    "subtopic": "14.2 Advanced Architecture Q&A",
    "title": "Q54: How to mock REST API responses? (Level: Intermediate)",
    "level": "inter",
    "why": "Use page.route() to fulfill requests with custom status codes and JSON payloads. Essential knowledge for technical interviews covering isolated frontend component testing..",
    "summary": "Use page.route() to fulfill requests with custom status codes and JSON payloads. Essential knowledge for technical interviews covering isolated frontend component testing..",
    "detail": {
      "why": "Use page.route() to fulfill requests with custom status codes and JSON payloads. Essential knowledge for technical interviews covering isolated frontend component testing..",
      "how": "await page.route('/api/user', route => route.fulfill({ status: 200, body: JSON.stringify({ name: 'Test' }) })); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Isolated frontend component testing. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q54\nimport { test, expect } from '@playwright/test';\n\ntest('Q54 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to mock REST API responses?');\n});"
    }
  },
  {
    "id": "s14-55",
    "section": "Interview Prep",
    "subtopic": "14.2 Advanced Architecture Q&A",
    "title": "Q55: What is page.evaluate() and when to use it? (Level: Intermediate)",
    "level": "inter",
    "why": "Executes JavaScript directly inside the browser DOM context. Essential knowledge for technical interviews covering accessing browser global variables or dom apis..",
    "summary": "Executes JavaScript directly inside the browser DOM context. Essential knowledge for technical interviews covering accessing browser global variables or dom apis..",
    "detail": {
      "why": "Executes JavaScript directly inside the browser DOM context. Essential knowledge for technical interviews covering accessing browser global variables or dom apis..",
      "how": "const title = await page.evaluate(() => document.title); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Accessing browser global variables or DOM APIs. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q55\nimport { test, expect } from '@playwright/test';\n\ntest('Q55 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: What is page.evaluate() and when to use it?');\n});"
    }
  },
  {
    "id": "s14-56",
    "section": "Interview Prep",
    "subtopic": "14.2 Advanced Architecture Q&A",
    "title": "Q56: How to test multi-tab / popup workflows? (Level: Intermediate)",
    "level": "inter",
    "why": "Listen for the 'popup' event on page or context to obtain reference to new tabs. Essential knowledge for technical interviews covering multi-tab user journey verification..",
    "summary": "Listen for the 'popup' event on page or context to obtain reference to new tabs. Essential knowledge for technical interviews covering multi-tab user journey verification..",
    "detail": {
      "why": "Listen for the 'popup' event on page or context to obtain reference to new tabs. Essential knowledge for technical interviews covering multi-tab user journey verification..",
      "how": "const [popup] = await Promise.all([page.waitForEvent('popup'), page.getByRole('link').click()]); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Multi-tab user journey verification. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q56\nimport { test, expect } from '@playwright/test';\n\ntest('Q56 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to test multi-tab / popup workflows?');\n});"
    }
  },
  {
    "id": "s14-57",
    "section": "Interview Prep",
    "subtopic": "14.2 Advanced Architecture Q&A",
    "title": "Q57: Explain Visual Comparison in Playwright. (Level: Intermediate)",
    "level": "inter",
    "why": "Compares current screenshot against baseline golden images using pixel diffing algorithms. Essential knowledge for technical interviews covering visual regression testing in ui components..",
    "summary": "Compares current screenshot against baseline golden images using pixel diffing algorithms. Essential knowledge for technical interviews covering visual regression testing in ui components..",
    "detail": {
      "why": "Compares current screenshot against baseline golden images using pixel diffing algorithms. Essential knowledge for technical interviews covering visual regression testing in ui components..",
      "how": "await expect(page).toHaveScreenshot('dashboard.png'); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Visual regression testing in UI components. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q57\nimport { test, expect } from '@playwright/test';\n\ntest('Q57 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: Explain Visual Comparison in Playwright.');\n});"
    }
  },
  {
    "id": "s14-58",
    "section": "Interview Prep",
    "subtopic": "14.2 Advanced Architecture Q&A",
    "title": "Q58: How to handle basic HTTP auth popups? (Level: Intermediate)",
    "level": "inter",
    "why": "Pass HTTP credentials in context configuration or URL. Essential knowledge for technical interviews covering testing environments behind basic auth..",
    "summary": "Pass HTTP credentials in context configuration or URL. Essential knowledge for technical interviews covering testing environments behind basic auth..",
    "detail": {
      "why": "Pass HTTP credentials in context configuration or URL. Essential knowledge for technical interviews covering testing environments behind basic auth..",
      "how": "const context = await browser.newContext({ httpCredentials: { username: 'admin', password: 'secret' } }); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Testing environments behind basic auth. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q58\nimport { test, expect } from '@playwright/test';\n\ntest('Q58 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to handle basic HTTP auth popups?');\n});"
    }
  },
  {
    "id": "s14-59",
    "section": "Interview Prep",
    "subtopic": "14.2 Advanced Architecture Q&A",
    "title": "Q59: What is the difference between page.waitForSelector and locator.waitFor? (Level: Intermediate)",
    "level": "inter",
    "why": "locator.waitFor uses auto-retrying locators while page.waitForSelector is legacy. Essential knowledge for technical interviews covering waiting for dynamic dom state transitions..",
    "summary": "locator.waitFor uses auto-retrying locators while page.waitForSelector is legacy. Essential knowledge for technical interviews covering waiting for dynamic dom state transitions..",
    "detail": {
      "why": "locator.waitFor uses auto-retrying locators while page.waitForSelector is legacy. Essential knowledge for technical interviews covering waiting for dynamic dom state transitions..",
      "how": "Use await locator.waitFor({ state: 'attached' }). Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Waiting for dynamic DOM state transitions. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q59\nimport { test, expect } from '@playwright/test';\n\ntest('Q59 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: What is the difference between page.waitForSelector and locator.waitFor?');\n});"
    }
  },
  {
    "id": "s14-60",
    "section": "Interview Prep",
    "subtopic": "14.2 Advanced Architecture Q&A",
    "title": "Q60: How to run Playwright tests in Docker? (Level: Intermediate)",
    "level": "inter",
    "why": "Microsoft provides official Docker images (mcr.microsoft.com/playwright:v1.40.0-jammy) preloaded with browsers and dependencies. Essential knowledge for technical interviews covering reproducible ci environments across platforms..",
    "summary": "Microsoft provides official Docker images (mcr.microsoft.com/playwright:v1.40.0-jammy) preloaded with browsers and dependencies. Essential knowledge for technical interviews covering reproducible ci environments across platforms..",
    "detail": {
      "why": "Microsoft provides official Docker images (mcr.microsoft.com/playwright:v1.40.0-jammy) preloaded with browsers and dependencies. Essential knowledge for technical interviews covering reproducible ci environments across platforms..",
      "how": "docker run -v $PWD:/work -w /work mcr.microsoft.com/playwright:v1.40.0-jammy npx playwright test Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Reproducible CI environments across platforms. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q60\nimport { test, expect } from '@playwright/test';\n\ntest('Q60 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to run Playwright tests in Docker?');\n});"
    }
  },
  {
    "id": "s14-61",
    "section": "Interview Prep",
    "subtopic": "14.2 Advanced Architecture Q&A",
    "title": "Q61: How to handle Shadow DOM elements? (Level: Intermediate)",
    "level": "inter",
    "why": "Playwright pierces Shadow DOM boundaries natively without needing special selectors. Essential knowledge for technical interviews covering shadow dom testing in web components..",
    "summary": "Playwright pierces Shadow DOM boundaries natively without needing special selectors. Essential knowledge for technical interviews covering shadow dom testing in web components..",
    "detail": {
      "why": "Playwright pierces Shadow DOM boundaries natively without needing special selectors. Essential knowledge for technical interviews covering shadow dom testing in web components..",
      "how": "Use standard getByRole or CSS locators. Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Shadow DOM testing in Web Components. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q61\nimport { test, expect } from '@playwright/test';\n\ntest('Q61 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to handle Shadow DOM elements?');\n});"
    }
  },
  {
    "id": "s14-62",
    "section": "Interview Prep",
    "subtopic": "14.2 Advanced Architecture Q&A",
    "title": "Q62: Difference between toHaveText and toContainText? (Level: Intermediate)",
    "level": "inter",
    "why": "toHaveText requires exact string match, while toContainText checks for substring inclusion. Essential knowledge for technical interviews covering assertion precision in text validation..",
    "summary": "toHaveText requires exact string match, while toContainText checks for substring inclusion. Essential knowledge for technical interviews covering assertion precision in text validation..",
    "detail": {
      "why": "toHaveText requires exact string match, while toContainText checks for substring inclusion. Essential knowledge for technical interviews covering assertion precision in text validation..",
      "how": "Use toHaveText for strict equality and toContainText for partial matches. Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Assertion precision in text validation. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q62\nimport { test, expect } from '@playwright/test';\n\ntest('Q62 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: Difference between toHaveText and toContainText?');\n});"
    }
  },
  {
    "id": "s14-63",
    "section": "Interview Prep",
    "subtopic": "14.2 Advanced Architecture Q&A",
    "title": "Q63: How to intercept and abort network requests? (Level: Intermediate)",
    "level": "inter",
    "why": "Use page.route() and call route.abort() to block unwanted requests like third-party analytics. Essential knowledge for technical interviews covering optimizing speed by blocking heavy media..",
    "summary": "Use page.route() and call route.abort() to block unwanted requests like third-party analytics. Essential knowledge for technical interviews covering optimizing speed by blocking heavy media..",
    "detail": {
      "why": "Use page.route() and call route.abort() to block unwanted requests like third-party analytics. Essential knowledge for technical interviews covering optimizing speed by blocking heavy media..",
      "how": "await page.route('**/*.png', route => route.abort()); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Optimizing speed by blocking heavy media. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q63\nimport { test, expect } from '@playwright/test';\n\ntest('Q63 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to intercept and abort network requests?');\n});"
    }
  },
  {
    "id": "s14-64",
    "section": "Interview Prep",
    "subtopic": "14.2 Advanced Architecture Q&A",
    "title": "Q64: How to mock REST API responses? (Level: Intermediate)",
    "level": "inter",
    "why": "Use page.route() to fulfill requests with custom status codes and JSON payloads. Essential knowledge for technical interviews covering isolated frontend component testing..",
    "summary": "Use page.route() to fulfill requests with custom status codes and JSON payloads. Essential knowledge for technical interviews covering isolated frontend component testing..",
    "detail": {
      "why": "Use page.route() to fulfill requests with custom status codes and JSON payloads. Essential knowledge for technical interviews covering isolated frontend component testing..",
      "how": "await page.route('/api/user', route => route.fulfill({ status: 200, body: JSON.stringify({ name: 'Test' }) })); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Isolated frontend component testing. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q64\nimport { test, expect } from '@playwright/test';\n\ntest('Q64 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to mock REST API responses?');\n});"
    }
  },
  {
    "id": "s14-65",
    "section": "Interview Prep",
    "subtopic": "14.2 Advanced Architecture Q&A",
    "title": "Q65: What is page.evaluate() and when to use it? (Level: Intermediate)",
    "level": "inter",
    "why": "Executes JavaScript directly inside the browser DOM context. Essential knowledge for technical interviews covering accessing browser global variables or dom apis..",
    "summary": "Executes JavaScript directly inside the browser DOM context. Essential knowledge for technical interviews covering accessing browser global variables or dom apis..",
    "detail": {
      "why": "Executes JavaScript directly inside the browser DOM context. Essential knowledge for technical interviews covering accessing browser global variables or dom apis..",
      "how": "const title = await page.evaluate(() => document.title); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Accessing browser global variables or DOM APIs. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q65\nimport { test, expect } from '@playwright/test';\n\ntest('Q65 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: What is page.evaluate() and when to use it?');\n});"
    }
  },
  {
    "id": "s14-66",
    "section": "Interview Prep",
    "subtopic": "14.2 Advanced Architecture Q&A",
    "title": "Q66: How to test multi-tab / popup workflows? (Level: Intermediate)",
    "level": "inter",
    "why": "Listen for the 'popup' event on page or context to obtain reference to new tabs. Essential knowledge for technical interviews covering multi-tab user journey verification..",
    "summary": "Listen for the 'popup' event on page or context to obtain reference to new tabs. Essential knowledge for technical interviews covering multi-tab user journey verification..",
    "detail": {
      "why": "Listen for the 'popup' event on page or context to obtain reference to new tabs. Essential knowledge for technical interviews covering multi-tab user journey verification..",
      "how": "const [popup] = await Promise.all([page.waitForEvent('popup'), page.getByRole('link').click()]); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Multi-tab user journey verification. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q66\nimport { test, expect } from '@playwright/test';\n\ntest('Q66 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to test multi-tab / popup workflows?');\n});"
    }
  },
  {
    "id": "s14-67",
    "section": "Interview Prep",
    "subtopic": "14.2 Advanced Architecture Q&A",
    "title": "Q67: Explain Visual Comparison in Playwright. (Level: Intermediate)",
    "level": "inter",
    "why": "Compares current screenshot against baseline golden images using pixel diffing algorithms. Essential knowledge for technical interviews covering visual regression testing in ui components..",
    "summary": "Compares current screenshot against baseline golden images using pixel diffing algorithms. Essential knowledge for technical interviews covering visual regression testing in ui components..",
    "detail": {
      "why": "Compares current screenshot against baseline golden images using pixel diffing algorithms. Essential knowledge for technical interviews covering visual regression testing in ui components..",
      "how": "await expect(page).toHaveScreenshot('dashboard.png'); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Visual regression testing in UI components. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q67\nimport { test, expect } from '@playwright/test';\n\ntest('Q67 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: Explain Visual Comparison in Playwright.');\n});"
    }
  },
  {
    "id": "s14-68",
    "section": "Interview Prep",
    "subtopic": "14.2 Advanced Architecture Q&A",
    "title": "Q68: How to handle basic HTTP auth popups? (Level: Intermediate)",
    "level": "inter",
    "why": "Pass HTTP credentials in context configuration or URL. Essential knowledge for technical interviews covering testing environments behind basic auth..",
    "summary": "Pass HTTP credentials in context configuration or URL. Essential knowledge for technical interviews covering testing environments behind basic auth..",
    "detail": {
      "why": "Pass HTTP credentials in context configuration or URL. Essential knowledge for technical interviews covering testing environments behind basic auth..",
      "how": "const context = await browser.newContext({ httpCredentials: { username: 'admin', password: 'secret' } }); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Testing environments behind basic auth. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q68\nimport { test, expect } from '@playwright/test';\n\ntest('Q68 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to handle basic HTTP auth popups?');\n});"
    }
  },
  {
    "id": "s14-69",
    "section": "Interview Prep",
    "subtopic": "14.2 Advanced Architecture Q&A",
    "title": "Q69: What is the difference between page.waitForSelector and locator.waitFor? (Level: Intermediate)",
    "level": "inter",
    "why": "locator.waitFor uses auto-retrying locators while page.waitForSelector is legacy. Essential knowledge for technical interviews covering waiting for dynamic dom state transitions..",
    "summary": "locator.waitFor uses auto-retrying locators while page.waitForSelector is legacy. Essential knowledge for technical interviews covering waiting for dynamic dom state transitions..",
    "detail": {
      "why": "locator.waitFor uses auto-retrying locators while page.waitForSelector is legacy. Essential knowledge for technical interviews covering waiting for dynamic dom state transitions..",
      "how": "Use await locator.waitFor({ state: 'attached' }). Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Waiting for dynamic DOM state transitions. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q69\nimport { test, expect } from '@playwright/test';\n\ntest('Q69 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: What is the difference between page.waitForSelector and locator.waitFor?');\n});"
    }
  },
  {
    "id": "s14-70",
    "section": "Interview Prep",
    "subtopic": "14.2 Advanced Architecture Q&A",
    "title": "Q70: How to run Playwright tests in Docker? (Level: Intermediate)",
    "level": "inter",
    "why": "Microsoft provides official Docker images (mcr.microsoft.com/playwright:v1.40.0-jammy) preloaded with browsers and dependencies. Essential knowledge for technical interviews covering reproducible ci environments across platforms..",
    "summary": "Microsoft provides official Docker images (mcr.microsoft.com/playwright:v1.40.0-jammy) preloaded with browsers and dependencies. Essential knowledge for technical interviews covering reproducible ci environments across platforms..",
    "detail": {
      "why": "Microsoft provides official Docker images (mcr.microsoft.com/playwright:v1.40.0-jammy) preloaded with browsers and dependencies. Essential knowledge for technical interviews covering reproducible ci environments across platforms..",
      "how": "docker run -v $PWD:/work -w /work mcr.microsoft.com/playwright:v1.40.0-jammy npx playwright test Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Reproducible CI environments across platforms. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q70\nimport { test, expect } from '@playwright/test';\n\ntest('Q70 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to run Playwright tests in Docker?');\n});"
    }
  },
  {
    "id": "s14-71",
    "section": "Interview Prep",
    "subtopic": "14.2 Advanced Architecture Q&A",
    "title": "Q71: How to handle Shadow DOM elements? (Level: Intermediate)",
    "level": "inter",
    "why": "Playwright pierces Shadow DOM boundaries natively without needing special selectors. Essential knowledge for technical interviews covering shadow dom testing in web components..",
    "summary": "Playwright pierces Shadow DOM boundaries natively without needing special selectors. Essential knowledge for technical interviews covering shadow dom testing in web components..",
    "detail": {
      "why": "Playwright pierces Shadow DOM boundaries natively without needing special selectors. Essential knowledge for technical interviews covering shadow dom testing in web components..",
      "how": "Use standard getByRole or CSS locators. Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Shadow DOM testing in Web Components. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q71\nimport { test, expect } from '@playwright/test';\n\ntest('Q71 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to handle Shadow DOM elements?');\n});"
    }
  },
  {
    "id": "s14-72",
    "section": "Interview Prep",
    "subtopic": "14.2 Advanced Architecture Q&A",
    "title": "Q72: Difference between toHaveText and toContainText? (Level: Intermediate)",
    "level": "inter",
    "why": "toHaveText requires exact string match, while toContainText checks for substring inclusion. Essential knowledge for technical interviews covering assertion precision in text validation..",
    "summary": "toHaveText requires exact string match, while toContainText checks for substring inclusion. Essential knowledge for technical interviews covering assertion precision in text validation..",
    "detail": {
      "why": "toHaveText requires exact string match, while toContainText checks for substring inclusion. Essential knowledge for technical interviews covering assertion precision in text validation..",
      "how": "Use toHaveText for strict equality and toContainText for partial matches. Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Assertion precision in text validation. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q72\nimport { test, expect } from '@playwright/test';\n\ntest('Q72 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: Difference between toHaveText and toContainText?');\n});"
    }
  },
  {
    "id": "s14-73",
    "section": "Interview Prep",
    "subtopic": "14.2 Advanced Architecture Q&A",
    "title": "Q73: How to intercept and abort network requests? (Level: Intermediate)",
    "level": "inter",
    "why": "Use page.route() and call route.abort() to block unwanted requests like third-party analytics. Essential knowledge for technical interviews covering optimizing speed by blocking heavy media..",
    "summary": "Use page.route() and call route.abort() to block unwanted requests like third-party analytics. Essential knowledge for technical interviews covering optimizing speed by blocking heavy media..",
    "detail": {
      "why": "Use page.route() and call route.abort() to block unwanted requests like third-party analytics. Essential knowledge for technical interviews covering optimizing speed by blocking heavy media..",
      "how": "await page.route('**/*.png', route => route.abort()); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Optimizing speed by blocking heavy media. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q73\nimport { test, expect } from '@playwright/test';\n\ntest('Q73 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to intercept and abort network requests?');\n});"
    }
  },
  {
    "id": "s14-74",
    "section": "Interview Prep",
    "subtopic": "14.2 Advanced Architecture Q&A",
    "title": "Q74: How to mock REST API responses? (Level: Intermediate)",
    "level": "inter",
    "why": "Use page.route() to fulfill requests with custom status codes and JSON payloads. Essential knowledge for technical interviews covering isolated frontend component testing..",
    "summary": "Use page.route() to fulfill requests with custom status codes and JSON payloads. Essential knowledge for technical interviews covering isolated frontend component testing..",
    "detail": {
      "why": "Use page.route() to fulfill requests with custom status codes and JSON payloads. Essential knowledge for technical interviews covering isolated frontend component testing..",
      "how": "await page.route('/api/user', route => route.fulfill({ status: 200, body: JSON.stringify({ name: 'Test' }) })); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Isolated frontend component testing. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q74\nimport { test, expect } from '@playwright/test';\n\ntest('Q74 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to mock REST API responses?');\n});"
    }
  },
  {
    "id": "s14-75",
    "section": "Interview Prep",
    "subtopic": "14.2 Advanced Architecture Q&A",
    "title": "Q75: What is page.evaluate() and when to use it? (Level: Intermediate)",
    "level": "inter",
    "why": "Executes JavaScript directly inside the browser DOM context. Essential knowledge for technical interviews covering accessing browser global variables or dom apis..",
    "summary": "Executes JavaScript directly inside the browser DOM context. Essential knowledge for technical interviews covering accessing browser global variables or dom apis..",
    "detail": {
      "why": "Executes JavaScript directly inside the browser DOM context. Essential knowledge for technical interviews covering accessing browser global variables or dom apis..",
      "how": "const title = await page.evaluate(() => document.title); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Accessing browser global variables or DOM APIs. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q75\nimport { test, expect } from '@playwright/test';\n\ntest('Q75 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: What is page.evaluate() and when to use it?');\n});"
    }
  },
  {
    "id": "s14-76",
    "section": "Interview Prep",
    "subtopic": "14.2 Advanced Architecture Q&A",
    "title": "Q76: How to test multi-tab / popup workflows? (Level: Intermediate)",
    "level": "inter",
    "why": "Listen for the 'popup' event on page or context to obtain reference to new tabs. Essential knowledge for technical interviews covering multi-tab user journey verification..",
    "summary": "Listen for the 'popup' event on page or context to obtain reference to new tabs. Essential knowledge for technical interviews covering multi-tab user journey verification..",
    "detail": {
      "why": "Listen for the 'popup' event on page or context to obtain reference to new tabs. Essential knowledge for technical interviews covering multi-tab user journey verification..",
      "how": "const [popup] = await Promise.all([page.waitForEvent('popup'), page.getByRole('link').click()]); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Multi-tab user journey verification. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q76\nimport { test, expect } from '@playwright/test';\n\ntest('Q76 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to test multi-tab / popup workflows?');\n});"
    }
  },
  {
    "id": "s14-77",
    "section": "Interview Prep",
    "subtopic": "14.2 Advanced Architecture Q&A",
    "title": "Q77: Explain Visual Comparison in Playwright. (Level: Intermediate)",
    "level": "inter",
    "why": "Compares current screenshot against baseline golden images using pixel diffing algorithms. Essential knowledge for technical interviews covering visual regression testing in ui components..",
    "summary": "Compares current screenshot against baseline golden images using pixel diffing algorithms. Essential knowledge for technical interviews covering visual regression testing in ui components..",
    "detail": {
      "why": "Compares current screenshot against baseline golden images using pixel diffing algorithms. Essential knowledge for technical interviews covering visual regression testing in ui components..",
      "how": "await expect(page).toHaveScreenshot('dashboard.png'); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Visual regression testing in UI components. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q77\nimport { test, expect } from '@playwright/test';\n\ntest('Q77 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: Explain Visual Comparison in Playwright.');\n});"
    }
  },
  {
    "id": "s14-78",
    "section": "Interview Prep",
    "subtopic": "14.2 Advanced Architecture Q&A",
    "title": "Q78: How to handle basic HTTP auth popups? (Level: Intermediate)",
    "level": "inter",
    "why": "Pass HTTP credentials in context configuration or URL. Essential knowledge for technical interviews covering testing environments behind basic auth..",
    "summary": "Pass HTTP credentials in context configuration or URL. Essential knowledge for technical interviews covering testing environments behind basic auth..",
    "detail": {
      "why": "Pass HTTP credentials in context configuration or URL. Essential knowledge for technical interviews covering testing environments behind basic auth..",
      "how": "const context = await browser.newContext({ httpCredentials: { username: 'admin', password: 'secret' } }); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Testing environments behind basic auth. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q78\nimport { test, expect } from '@playwright/test';\n\ntest('Q78 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to handle basic HTTP auth popups?');\n});"
    }
  },
  {
    "id": "s14-79",
    "section": "Interview Prep",
    "subtopic": "14.2 Advanced Architecture Q&A",
    "title": "Q79: What is the difference between page.waitForSelector and locator.waitFor? (Level: Intermediate)",
    "level": "inter",
    "why": "locator.waitFor uses auto-retrying locators while page.waitForSelector is legacy. Essential knowledge for technical interviews covering waiting for dynamic dom state transitions..",
    "summary": "locator.waitFor uses auto-retrying locators while page.waitForSelector is legacy. Essential knowledge for technical interviews covering waiting for dynamic dom state transitions..",
    "detail": {
      "why": "locator.waitFor uses auto-retrying locators while page.waitForSelector is legacy. Essential knowledge for technical interviews covering waiting for dynamic dom state transitions..",
      "how": "Use await locator.waitFor({ state: 'attached' }). Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Waiting for dynamic DOM state transitions. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q79\nimport { test, expect } from '@playwright/test';\n\ntest('Q79 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: What is the difference between page.waitForSelector and locator.waitFor?');\n});"
    }
  },
  {
    "id": "s14-80",
    "section": "Interview Prep",
    "subtopic": "14.2 Advanced Architecture Q&A",
    "title": "Q80: How to run Playwright tests in Docker? (Level: Intermediate)",
    "level": "inter",
    "why": "Microsoft provides official Docker images (mcr.microsoft.com/playwright:v1.40.0-jammy) preloaded with browsers and dependencies. Essential knowledge for technical interviews covering reproducible ci environments across platforms..",
    "summary": "Microsoft provides official Docker images (mcr.microsoft.com/playwright:v1.40.0-jammy) preloaded with browsers and dependencies. Essential knowledge for technical interviews covering reproducible ci environments across platforms..",
    "detail": {
      "why": "Microsoft provides official Docker images (mcr.microsoft.com/playwright:v1.40.0-jammy) preloaded with browsers and dependencies. Essential knowledge for technical interviews covering reproducible ci environments across platforms..",
      "how": "docker run -v $PWD:/work -w /work mcr.microsoft.com/playwright:v1.40.0-jammy npx playwright test Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Reproducible CI environments across platforms. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q80\nimport { test, expect } from '@playwright/test';\n\ntest('Q80 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to run Playwright tests in Docker?');\n});"
    }
  },
  {
    "id": "s14-81",
    "section": "Interview Prep",
    "subtopic": "14.2 Advanced Architecture Q&A",
    "title": "Q81: How to handle Shadow DOM elements? (Level: Senior)",
    "level": "adv",
    "why": "Playwright pierces Shadow DOM boundaries natively without needing special selectors. Essential knowledge for technical interviews covering shadow dom testing in web components..",
    "summary": "Playwright pierces Shadow DOM boundaries natively without needing special selectors. Essential knowledge for technical interviews covering shadow dom testing in web components..",
    "detail": {
      "why": "Playwright pierces Shadow DOM boundaries natively without needing special selectors. Essential knowledge for technical interviews covering shadow dom testing in web components..",
      "how": "Use standard getByRole or CSS locators. Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Shadow DOM testing in Web Components. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q81\nimport { test, expect } from '@playwright/test';\n\ntest('Q81 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to handle Shadow DOM elements?');\n});"
    }
  },
  {
    "id": "s14-82",
    "section": "Interview Prep",
    "subtopic": "14.2 Advanced Architecture Q&A",
    "title": "Q82: Difference between toHaveText and toContainText? (Level: Senior)",
    "level": "adv",
    "why": "toHaveText requires exact string match, while toContainText checks for substring inclusion. Essential knowledge for technical interviews covering assertion precision in text validation..",
    "summary": "toHaveText requires exact string match, while toContainText checks for substring inclusion. Essential knowledge for technical interviews covering assertion precision in text validation..",
    "detail": {
      "why": "toHaveText requires exact string match, while toContainText checks for substring inclusion. Essential knowledge for technical interviews covering assertion precision in text validation..",
      "how": "Use toHaveText for strict equality and toContainText for partial matches. Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Assertion precision in text validation. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q82\nimport { test, expect } from '@playwright/test';\n\ntest('Q82 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: Difference between toHaveText and toContainText?');\n});"
    }
  },
  {
    "id": "s14-83",
    "section": "Interview Prep",
    "subtopic": "14.2 Advanced Architecture Q&A",
    "title": "Q83: How to intercept and abort network requests? (Level: Senior)",
    "level": "adv",
    "why": "Use page.route() and call route.abort() to block unwanted requests like third-party analytics. Essential knowledge for technical interviews covering optimizing speed by blocking heavy media..",
    "summary": "Use page.route() and call route.abort() to block unwanted requests like third-party analytics. Essential knowledge for technical interviews covering optimizing speed by blocking heavy media..",
    "detail": {
      "why": "Use page.route() and call route.abort() to block unwanted requests like third-party analytics. Essential knowledge for technical interviews covering optimizing speed by blocking heavy media..",
      "how": "await page.route('**/*.png', route => route.abort()); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Optimizing speed by blocking heavy media. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q83\nimport { test, expect } from '@playwright/test';\n\ntest('Q83 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to intercept and abort network requests?');\n});"
    }
  },
  {
    "id": "s14-84",
    "section": "Interview Prep",
    "subtopic": "14.2 Advanced Architecture Q&A",
    "title": "Q84: How to mock REST API responses? (Level: Senior)",
    "level": "adv",
    "why": "Use page.route() to fulfill requests with custom status codes and JSON payloads. Essential knowledge for technical interviews covering isolated frontend component testing..",
    "summary": "Use page.route() to fulfill requests with custom status codes and JSON payloads. Essential knowledge for technical interviews covering isolated frontend component testing..",
    "detail": {
      "why": "Use page.route() to fulfill requests with custom status codes and JSON payloads. Essential knowledge for technical interviews covering isolated frontend component testing..",
      "how": "await page.route('/api/user', route => route.fulfill({ status: 200, body: JSON.stringify({ name: 'Test' }) })); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Isolated frontend component testing. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q84\nimport { test, expect } from '@playwright/test';\n\ntest('Q84 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to mock REST API responses?');\n});"
    }
  },
  {
    "id": "s14-85",
    "section": "Interview Prep",
    "subtopic": "14.2 Advanced Architecture Q&A",
    "title": "Q85: What is page.evaluate() and when to use it? (Level: Senior)",
    "level": "adv",
    "why": "Executes JavaScript directly inside the browser DOM context. Essential knowledge for technical interviews covering accessing browser global variables or dom apis..",
    "summary": "Executes JavaScript directly inside the browser DOM context. Essential knowledge for technical interviews covering accessing browser global variables or dom apis..",
    "detail": {
      "why": "Executes JavaScript directly inside the browser DOM context. Essential knowledge for technical interviews covering accessing browser global variables or dom apis..",
      "how": "const title = await page.evaluate(() => document.title); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Accessing browser global variables or DOM APIs. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q85\nimport { test, expect } from '@playwright/test';\n\ntest('Q85 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: What is page.evaluate() and when to use it?');\n});"
    }
  },
  {
    "id": "s14-86",
    "section": "Interview Prep",
    "subtopic": "14.2 Advanced Architecture Q&A",
    "title": "Q86: How to test multi-tab / popup workflows? (Level: Senior)",
    "level": "adv",
    "why": "Listen for the 'popup' event on page or context to obtain reference to new tabs. Essential knowledge for technical interviews covering multi-tab user journey verification..",
    "summary": "Listen for the 'popup' event on page or context to obtain reference to new tabs. Essential knowledge for technical interviews covering multi-tab user journey verification..",
    "detail": {
      "why": "Listen for the 'popup' event on page or context to obtain reference to new tabs. Essential knowledge for technical interviews covering multi-tab user journey verification..",
      "how": "const [popup] = await Promise.all([page.waitForEvent('popup'), page.getByRole('link').click()]); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Multi-tab user journey verification. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q86\nimport { test, expect } from '@playwright/test';\n\ntest('Q86 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to test multi-tab / popup workflows?');\n});"
    }
  },
  {
    "id": "s14-87",
    "section": "Interview Prep",
    "subtopic": "14.2 Advanced Architecture Q&A",
    "title": "Q87: Explain Visual Comparison in Playwright. (Level: Senior)",
    "level": "adv",
    "why": "Compares current screenshot against baseline golden images using pixel diffing algorithms. Essential knowledge for technical interviews covering visual regression testing in ui components..",
    "summary": "Compares current screenshot against baseline golden images using pixel diffing algorithms. Essential knowledge for technical interviews covering visual regression testing in ui components..",
    "detail": {
      "why": "Compares current screenshot against baseline golden images using pixel diffing algorithms. Essential knowledge for technical interviews covering visual regression testing in ui components..",
      "how": "await expect(page).toHaveScreenshot('dashboard.png'); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Visual regression testing in UI components. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q87\nimport { test, expect } from '@playwright/test';\n\ntest('Q87 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: Explain Visual Comparison in Playwright.');\n});"
    }
  },
  {
    "id": "s14-88",
    "section": "Interview Prep",
    "subtopic": "14.2 Advanced Architecture Q&A",
    "title": "Q88: How to handle basic HTTP auth popups? (Level: Senior)",
    "level": "adv",
    "why": "Pass HTTP credentials in context configuration or URL. Essential knowledge for technical interviews covering testing environments behind basic auth..",
    "summary": "Pass HTTP credentials in context configuration or URL. Essential knowledge for technical interviews covering testing environments behind basic auth..",
    "detail": {
      "why": "Pass HTTP credentials in context configuration or URL. Essential knowledge for technical interviews covering testing environments behind basic auth..",
      "how": "const context = await browser.newContext({ httpCredentials: { username: 'admin', password: 'secret' } }); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Testing environments behind basic auth. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q88\nimport { test, expect } from '@playwright/test';\n\ntest('Q88 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to handle basic HTTP auth popups?');\n});"
    }
  },
  {
    "id": "s14-89",
    "section": "Interview Prep",
    "subtopic": "14.2 Advanced Architecture Q&A",
    "title": "Q89: What is the difference between page.waitForSelector and locator.waitFor? (Level: Senior)",
    "level": "adv",
    "why": "locator.waitFor uses auto-retrying locators while page.waitForSelector is legacy. Essential knowledge for technical interviews covering waiting for dynamic dom state transitions..",
    "summary": "locator.waitFor uses auto-retrying locators while page.waitForSelector is legacy. Essential knowledge for technical interviews covering waiting for dynamic dom state transitions..",
    "detail": {
      "why": "locator.waitFor uses auto-retrying locators while page.waitForSelector is legacy. Essential knowledge for technical interviews covering waiting for dynamic dom state transitions..",
      "how": "Use await locator.waitFor({ state: 'attached' }). Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Waiting for dynamic DOM state transitions. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q89\nimport { test, expect } from '@playwright/test';\n\ntest('Q89 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: What is the difference between page.waitForSelector and locator.waitFor?');\n});"
    }
  },
  {
    "id": "s14-90",
    "section": "Interview Prep",
    "subtopic": "14.2 Advanced Architecture Q&A",
    "title": "Q90: How to run Playwright tests in Docker? (Level: Senior)",
    "level": "adv",
    "why": "Microsoft provides official Docker images (mcr.microsoft.com/playwright:v1.40.0-jammy) preloaded with browsers and dependencies. Essential knowledge for technical interviews covering reproducible ci environments across platforms..",
    "summary": "Microsoft provides official Docker images (mcr.microsoft.com/playwright:v1.40.0-jammy) preloaded with browsers and dependencies. Essential knowledge for technical interviews covering reproducible ci environments across platforms..",
    "detail": {
      "why": "Microsoft provides official Docker images (mcr.microsoft.com/playwright:v1.40.0-jammy) preloaded with browsers and dependencies. Essential knowledge for technical interviews covering reproducible ci environments across platforms..",
      "how": "docker run -v $PWD:/work -w /work mcr.microsoft.com/playwright:v1.40.0-jammy npx playwright test Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Reproducible CI environments across platforms. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q90\nimport { test, expect } from '@playwright/test';\n\ntest('Q90 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to run Playwright tests in Docker?');\n});"
    }
  },
  {
    "id": "s14-91",
    "section": "Interview Prep",
    "subtopic": "14.2 Advanced Architecture Q&A",
    "title": "Q91: How to handle Shadow DOM elements? (Level: Senior)",
    "level": "adv",
    "why": "Playwright pierces Shadow DOM boundaries natively without needing special selectors. Essential knowledge for technical interviews covering shadow dom testing in web components..",
    "summary": "Playwright pierces Shadow DOM boundaries natively without needing special selectors. Essential knowledge for technical interviews covering shadow dom testing in web components..",
    "detail": {
      "why": "Playwright pierces Shadow DOM boundaries natively without needing special selectors. Essential knowledge for technical interviews covering shadow dom testing in web components..",
      "how": "Use standard getByRole or CSS locators. Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Shadow DOM testing in Web Components. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q91\nimport { test, expect } from '@playwright/test';\n\ntest('Q91 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to handle Shadow DOM elements?');\n});"
    }
  },
  {
    "id": "s14-92",
    "section": "Interview Prep",
    "subtopic": "14.2 Advanced Architecture Q&A",
    "title": "Q92: Difference between toHaveText and toContainText? (Level: Senior)",
    "level": "adv",
    "why": "toHaveText requires exact string match, while toContainText checks for substring inclusion. Essential knowledge for technical interviews covering assertion precision in text validation..",
    "summary": "toHaveText requires exact string match, while toContainText checks for substring inclusion. Essential knowledge for technical interviews covering assertion precision in text validation..",
    "detail": {
      "why": "toHaveText requires exact string match, while toContainText checks for substring inclusion. Essential knowledge for technical interviews covering assertion precision in text validation..",
      "how": "Use toHaveText for strict equality and toContainText for partial matches. Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Assertion precision in text validation. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q92\nimport { test, expect } from '@playwright/test';\n\ntest('Q92 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: Difference between toHaveText and toContainText?');\n});"
    }
  },
  {
    "id": "s14-93",
    "section": "Interview Prep",
    "subtopic": "14.2 Advanced Architecture Q&A",
    "title": "Q93: How to intercept and abort network requests? (Level: Senior)",
    "level": "adv",
    "why": "Use page.route() and call route.abort() to block unwanted requests like third-party analytics. Essential knowledge for technical interviews covering optimizing speed by blocking heavy media..",
    "summary": "Use page.route() and call route.abort() to block unwanted requests like third-party analytics. Essential knowledge for technical interviews covering optimizing speed by blocking heavy media..",
    "detail": {
      "why": "Use page.route() and call route.abort() to block unwanted requests like third-party analytics. Essential knowledge for technical interviews covering optimizing speed by blocking heavy media..",
      "how": "await page.route('**/*.png', route => route.abort()); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Optimizing speed by blocking heavy media. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q93\nimport { test, expect } from '@playwright/test';\n\ntest('Q93 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to intercept and abort network requests?');\n});"
    }
  },
  {
    "id": "s14-94",
    "section": "Interview Prep",
    "subtopic": "14.2 Advanced Architecture Q&A",
    "title": "Q94: How to mock REST API responses? (Level: Senior)",
    "level": "adv",
    "why": "Use page.route() to fulfill requests with custom status codes and JSON payloads. Essential knowledge for technical interviews covering isolated frontend component testing..",
    "summary": "Use page.route() to fulfill requests with custom status codes and JSON payloads. Essential knowledge for technical interviews covering isolated frontend component testing..",
    "detail": {
      "why": "Use page.route() to fulfill requests with custom status codes and JSON payloads. Essential knowledge for technical interviews covering isolated frontend component testing..",
      "how": "await page.route('/api/user', route => route.fulfill({ status: 200, body: JSON.stringify({ name: 'Test' }) })); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Isolated frontend component testing. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q94\nimport { test, expect } from '@playwright/test';\n\ntest('Q94 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to mock REST API responses?');\n});"
    }
  },
  {
    "id": "s14-95",
    "section": "Interview Prep",
    "subtopic": "14.2 Advanced Architecture Q&A",
    "title": "Q95: What is page.evaluate() and when to use it? (Level: Senior)",
    "level": "adv",
    "why": "Executes JavaScript directly inside the browser DOM context. Essential knowledge for technical interviews covering accessing browser global variables or dom apis..",
    "summary": "Executes JavaScript directly inside the browser DOM context. Essential knowledge for technical interviews covering accessing browser global variables or dom apis..",
    "detail": {
      "why": "Executes JavaScript directly inside the browser DOM context. Essential knowledge for technical interviews covering accessing browser global variables or dom apis..",
      "how": "const title = await page.evaluate(() => document.title); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Accessing browser global variables or DOM APIs. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q95\nimport { test, expect } from '@playwright/test';\n\ntest('Q95 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: What is page.evaluate() and when to use it?');\n});"
    }
  },
  {
    "id": "s14-96",
    "section": "Interview Prep",
    "subtopic": "14.2 Advanced Architecture Q&A",
    "title": "Q96: How to test multi-tab / popup workflows? (Level: Senior)",
    "level": "adv",
    "why": "Listen for the 'popup' event on page or context to obtain reference to new tabs. Essential knowledge for technical interviews covering multi-tab user journey verification..",
    "summary": "Listen for the 'popup' event on page or context to obtain reference to new tabs. Essential knowledge for technical interviews covering multi-tab user journey verification..",
    "detail": {
      "why": "Listen for the 'popup' event on page or context to obtain reference to new tabs. Essential knowledge for technical interviews covering multi-tab user journey verification..",
      "how": "const [popup] = await Promise.all([page.waitForEvent('popup'), page.getByRole('link').click()]); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Multi-tab user journey verification. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q96\nimport { test, expect } from '@playwright/test';\n\ntest('Q96 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to test multi-tab / popup workflows?');\n});"
    }
  },
  {
    "id": "s14-97",
    "section": "Interview Prep",
    "subtopic": "14.2 Advanced Architecture Q&A",
    "title": "Q97: Explain Visual Comparison in Playwright. (Level: Senior)",
    "level": "adv",
    "why": "Compares current screenshot against baseline golden images using pixel diffing algorithms. Essential knowledge for technical interviews covering visual regression testing in ui components..",
    "summary": "Compares current screenshot against baseline golden images using pixel diffing algorithms. Essential knowledge for technical interviews covering visual regression testing in ui components..",
    "detail": {
      "why": "Compares current screenshot against baseline golden images using pixel diffing algorithms. Essential knowledge for technical interviews covering visual regression testing in ui components..",
      "how": "await expect(page).toHaveScreenshot('dashboard.png'); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Visual regression testing in UI components. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q97\nimport { test, expect } from '@playwright/test';\n\ntest('Q97 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: Explain Visual Comparison in Playwright.');\n});"
    }
  },
  {
    "id": "s14-98",
    "section": "Interview Prep",
    "subtopic": "14.2 Advanced Architecture Q&A",
    "title": "Q98: How to handle basic HTTP auth popups? (Level: Senior)",
    "level": "adv",
    "why": "Pass HTTP credentials in context configuration or URL. Essential knowledge for technical interviews covering testing environments behind basic auth..",
    "summary": "Pass HTTP credentials in context configuration or URL. Essential knowledge for technical interviews covering testing environments behind basic auth..",
    "detail": {
      "why": "Pass HTTP credentials in context configuration or URL. Essential knowledge for technical interviews covering testing environments behind basic auth..",
      "how": "const context = await browser.newContext({ httpCredentials: { username: 'admin', password: 'secret' } }); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Testing environments behind basic auth. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q98\nimport { test, expect } from '@playwright/test';\n\ntest('Q98 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to handle basic HTTP auth popups?');\n});"
    }
  },
  {
    "id": "s14-99",
    "section": "Interview Prep",
    "subtopic": "14.2 Advanced Architecture Q&A",
    "title": "Q99: What is the difference between page.waitForSelector and locator.waitFor? (Level: Senior)",
    "level": "adv",
    "why": "locator.waitFor uses auto-retrying locators while page.waitForSelector is legacy. Essential knowledge for technical interviews covering waiting for dynamic dom state transitions..",
    "summary": "locator.waitFor uses auto-retrying locators while page.waitForSelector is legacy. Essential knowledge for technical interviews covering waiting for dynamic dom state transitions..",
    "detail": {
      "why": "locator.waitFor uses auto-retrying locators while page.waitForSelector is legacy. Essential knowledge for technical interviews covering waiting for dynamic dom state transitions..",
      "how": "Use await locator.waitFor({ state: 'attached' }). Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Waiting for dynamic DOM state transitions. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q99\nimport { test, expect } from '@playwright/test';\n\ntest('Q99 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: What is the difference between page.waitForSelector and locator.waitFor?');\n});"
    }
  },
  {
    "id": "s14-100",
    "section": "Interview Prep",
    "subtopic": "14.2 Advanced Architecture Q&A",
    "title": "Q100: How to run Playwright tests in Docker? (Level: Senior)",
    "level": "adv",
    "why": "Microsoft provides official Docker images (mcr.microsoft.com/playwright:v1.40.0-jammy) preloaded with browsers and dependencies. Essential knowledge for technical interviews covering reproducible ci environments across platforms..",
    "summary": "Microsoft provides official Docker images (mcr.microsoft.com/playwright:v1.40.0-jammy) preloaded with browsers and dependencies. Essential knowledge for technical interviews covering reproducible ci environments across platforms..",
    "detail": {
      "why": "Microsoft provides official Docker images (mcr.microsoft.com/playwright:v1.40.0-jammy) preloaded with browsers and dependencies. Essential knowledge for technical interviews covering reproducible ci environments across platforms..",
      "how": "docker run -v $PWD:/work -w /work mcr.microsoft.com/playwright:v1.40.0-jammy npx playwright test Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Reproducible CI environments across platforms. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q100\nimport { test, expect } from '@playwright/test';\n\ntest('Q100 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to run Playwright tests in Docker?');\n});"
    }
  },
  {
    "id": "s14-101",
    "section": "Interview Prep",
    "subtopic": "14.3 Network & API Q&A",
    "title": "Q101: How to handle Shadow DOM elements? (Level: Senior)",
    "level": "adv",
    "why": "Playwright pierces Shadow DOM boundaries natively without needing special selectors. Essential knowledge for technical interviews covering shadow dom testing in web components..",
    "summary": "Playwright pierces Shadow DOM boundaries natively without needing special selectors. Essential knowledge for technical interviews covering shadow dom testing in web components..",
    "detail": {
      "why": "Playwright pierces Shadow DOM boundaries natively without needing special selectors. Essential knowledge for technical interviews covering shadow dom testing in web components..",
      "how": "Use standard getByRole or CSS locators. Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Shadow DOM testing in Web Components. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q101\nimport { test, expect } from '@playwright/test';\n\ntest('Q101 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to handle Shadow DOM elements?');\n});"
    }
  },
  {
    "id": "s14-102",
    "section": "Interview Prep",
    "subtopic": "14.3 Network & API Q&A",
    "title": "Q102: Difference between toHaveText and toContainText? (Level: Senior)",
    "level": "adv",
    "why": "toHaveText requires exact string match, while toContainText checks for substring inclusion. Essential knowledge for technical interviews covering assertion precision in text validation..",
    "summary": "toHaveText requires exact string match, while toContainText checks for substring inclusion. Essential knowledge for technical interviews covering assertion precision in text validation..",
    "detail": {
      "why": "toHaveText requires exact string match, while toContainText checks for substring inclusion. Essential knowledge for technical interviews covering assertion precision in text validation..",
      "how": "Use toHaveText for strict equality and toContainText for partial matches. Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Assertion precision in text validation. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q102\nimport { test, expect } from '@playwright/test';\n\ntest('Q102 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: Difference between toHaveText and toContainText?');\n});"
    }
  },
  {
    "id": "s14-103",
    "section": "Interview Prep",
    "subtopic": "14.3 Network & API Q&A",
    "title": "Q103: How to intercept and abort network requests? (Level: Senior)",
    "level": "adv",
    "why": "Use page.route() and call route.abort() to block unwanted requests like third-party analytics. Essential knowledge for technical interviews covering optimizing speed by blocking heavy media..",
    "summary": "Use page.route() and call route.abort() to block unwanted requests like third-party analytics. Essential knowledge for technical interviews covering optimizing speed by blocking heavy media..",
    "detail": {
      "why": "Use page.route() and call route.abort() to block unwanted requests like third-party analytics. Essential knowledge for technical interviews covering optimizing speed by blocking heavy media..",
      "how": "await page.route('**/*.png', route => route.abort()); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Optimizing speed by blocking heavy media. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q103\nimport { test, expect } from '@playwright/test';\n\ntest('Q103 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to intercept and abort network requests?');\n});"
    }
  },
  {
    "id": "s14-104",
    "section": "Interview Prep",
    "subtopic": "14.3 Network & API Q&A",
    "title": "Q104: How to mock REST API responses? (Level: Senior)",
    "level": "adv",
    "why": "Use page.route() to fulfill requests with custom status codes and JSON payloads. Essential knowledge for technical interviews covering isolated frontend component testing..",
    "summary": "Use page.route() to fulfill requests with custom status codes and JSON payloads. Essential knowledge for technical interviews covering isolated frontend component testing..",
    "detail": {
      "why": "Use page.route() to fulfill requests with custom status codes and JSON payloads. Essential knowledge for technical interviews covering isolated frontend component testing..",
      "how": "await page.route('/api/user', route => route.fulfill({ status: 200, body: JSON.stringify({ name: 'Test' }) })); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Isolated frontend component testing. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q104\nimport { test, expect } from '@playwright/test';\n\ntest('Q104 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to mock REST API responses?');\n});"
    }
  },
  {
    "id": "s14-105",
    "section": "Interview Prep",
    "subtopic": "14.3 Network & API Q&A",
    "title": "Q105: What is page.evaluate() and when to use it? (Level: Senior)",
    "level": "adv",
    "why": "Executes JavaScript directly inside the browser DOM context. Essential knowledge for technical interviews covering accessing browser global variables or dom apis..",
    "summary": "Executes JavaScript directly inside the browser DOM context. Essential knowledge for technical interviews covering accessing browser global variables or dom apis..",
    "detail": {
      "why": "Executes JavaScript directly inside the browser DOM context. Essential knowledge for technical interviews covering accessing browser global variables or dom apis..",
      "how": "const title = await page.evaluate(() => document.title); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Accessing browser global variables or DOM APIs. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q105\nimport { test, expect } from '@playwright/test';\n\ntest('Q105 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: What is page.evaluate() and when to use it?');\n});"
    }
  },
  {
    "id": "s14-106",
    "section": "Interview Prep",
    "subtopic": "14.3 Network & API Q&A",
    "title": "Q106: How to test multi-tab / popup workflows? (Level: Senior)",
    "level": "adv",
    "why": "Listen for the 'popup' event on page or context to obtain reference to new tabs. Essential knowledge for technical interviews covering multi-tab user journey verification..",
    "summary": "Listen for the 'popup' event on page or context to obtain reference to new tabs. Essential knowledge for technical interviews covering multi-tab user journey verification..",
    "detail": {
      "why": "Listen for the 'popup' event on page or context to obtain reference to new tabs. Essential knowledge for technical interviews covering multi-tab user journey verification..",
      "how": "const [popup] = await Promise.all([page.waitForEvent('popup'), page.getByRole('link').click()]); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Multi-tab user journey verification. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q106\nimport { test, expect } from '@playwright/test';\n\ntest('Q106 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to test multi-tab / popup workflows?');\n});"
    }
  },
  {
    "id": "s14-107",
    "section": "Interview Prep",
    "subtopic": "14.3 Network & API Q&A",
    "title": "Q107: Explain Visual Comparison in Playwright. (Level: Senior)",
    "level": "adv",
    "why": "Compares current screenshot against baseline golden images using pixel diffing algorithms. Essential knowledge for technical interviews covering visual regression testing in ui components..",
    "summary": "Compares current screenshot against baseline golden images using pixel diffing algorithms. Essential knowledge for technical interviews covering visual regression testing in ui components..",
    "detail": {
      "why": "Compares current screenshot against baseline golden images using pixel diffing algorithms. Essential knowledge for technical interviews covering visual regression testing in ui components..",
      "how": "await expect(page).toHaveScreenshot('dashboard.png'); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Visual regression testing in UI components. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q107\nimport { test, expect } from '@playwright/test';\n\ntest('Q107 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: Explain Visual Comparison in Playwright.');\n});"
    }
  },
  {
    "id": "s14-108",
    "section": "Interview Prep",
    "subtopic": "14.3 Network & API Q&A",
    "title": "Q108: How to handle basic HTTP auth popups? (Level: Senior)",
    "level": "adv",
    "why": "Pass HTTP credentials in context configuration or URL. Essential knowledge for technical interviews covering testing environments behind basic auth..",
    "summary": "Pass HTTP credentials in context configuration or URL. Essential knowledge for technical interviews covering testing environments behind basic auth..",
    "detail": {
      "why": "Pass HTTP credentials in context configuration or URL. Essential knowledge for technical interviews covering testing environments behind basic auth..",
      "how": "const context = await browser.newContext({ httpCredentials: { username: 'admin', password: 'secret' } }); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Testing environments behind basic auth. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q108\nimport { test, expect } from '@playwright/test';\n\ntest('Q108 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to handle basic HTTP auth popups?');\n});"
    }
  },
  {
    "id": "s14-109",
    "section": "Interview Prep",
    "subtopic": "14.3 Network & API Q&A",
    "title": "Q109: What is the difference between page.waitForSelector and locator.waitFor? (Level: Senior)",
    "level": "adv",
    "why": "locator.waitFor uses auto-retrying locators while page.waitForSelector is legacy. Essential knowledge for technical interviews covering waiting for dynamic dom state transitions..",
    "summary": "locator.waitFor uses auto-retrying locators while page.waitForSelector is legacy. Essential knowledge for technical interviews covering waiting for dynamic dom state transitions..",
    "detail": {
      "why": "locator.waitFor uses auto-retrying locators while page.waitForSelector is legacy. Essential knowledge for technical interviews covering waiting for dynamic dom state transitions..",
      "how": "Use await locator.waitFor({ state: 'attached' }). Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Waiting for dynamic DOM state transitions. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q109\nimport { test, expect } from '@playwright/test';\n\ntest('Q109 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: What is the difference between page.waitForSelector and locator.waitFor?');\n});"
    }
  },
  {
    "id": "s14-110",
    "section": "Interview Prep",
    "subtopic": "14.3 Network & API Q&A",
    "title": "Q110: How to run Playwright tests in Docker? (Level: Senior)",
    "level": "adv",
    "why": "Microsoft provides official Docker images (mcr.microsoft.com/playwright:v1.40.0-jammy) preloaded with browsers and dependencies. Essential knowledge for technical interviews covering reproducible ci environments across platforms..",
    "summary": "Microsoft provides official Docker images (mcr.microsoft.com/playwright:v1.40.0-jammy) preloaded with browsers and dependencies. Essential knowledge for technical interviews covering reproducible ci environments across platforms..",
    "detail": {
      "why": "Microsoft provides official Docker images (mcr.microsoft.com/playwright:v1.40.0-jammy) preloaded with browsers and dependencies. Essential knowledge for technical interviews covering reproducible ci environments across platforms..",
      "how": "docker run -v $PWD:/work -w /work mcr.microsoft.com/playwright:v1.40.0-jammy npx playwright test Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Reproducible CI environments across platforms. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q110\nimport { test, expect } from '@playwright/test';\n\ntest('Q110 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to run Playwright tests in Docker?');\n});"
    }
  },
  {
    "id": "s14-111",
    "section": "Interview Prep",
    "subtopic": "14.3 Network & API Q&A",
    "title": "Q111: How to handle Shadow DOM elements? (Level: Senior)",
    "level": "adv",
    "why": "Playwright pierces Shadow DOM boundaries natively without needing special selectors. Essential knowledge for technical interviews covering shadow dom testing in web components..",
    "summary": "Playwright pierces Shadow DOM boundaries natively without needing special selectors. Essential knowledge for technical interviews covering shadow dom testing in web components..",
    "detail": {
      "why": "Playwright pierces Shadow DOM boundaries natively without needing special selectors. Essential knowledge for technical interviews covering shadow dom testing in web components..",
      "how": "Use standard getByRole or CSS locators. Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Shadow DOM testing in Web Components. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q111\nimport { test, expect } from '@playwright/test';\n\ntest('Q111 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to handle Shadow DOM elements?');\n});"
    }
  },
  {
    "id": "s14-112",
    "section": "Interview Prep",
    "subtopic": "14.3 Network & API Q&A",
    "title": "Q112: Difference between toHaveText and toContainText? (Level: Senior)",
    "level": "adv",
    "why": "toHaveText requires exact string match, while toContainText checks for substring inclusion. Essential knowledge for technical interviews covering assertion precision in text validation..",
    "summary": "toHaveText requires exact string match, while toContainText checks for substring inclusion. Essential knowledge for technical interviews covering assertion precision in text validation..",
    "detail": {
      "why": "toHaveText requires exact string match, while toContainText checks for substring inclusion. Essential knowledge for technical interviews covering assertion precision in text validation..",
      "how": "Use toHaveText for strict equality and toContainText for partial matches. Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Assertion precision in text validation. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q112\nimport { test, expect } from '@playwright/test';\n\ntest('Q112 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: Difference between toHaveText and toContainText?');\n});"
    }
  },
  {
    "id": "s14-113",
    "section": "Interview Prep",
    "subtopic": "14.3 Network & API Q&A",
    "title": "Q113: How to intercept and abort network requests? (Level: Senior)",
    "level": "adv",
    "why": "Use page.route() and call route.abort() to block unwanted requests like third-party analytics. Essential knowledge for technical interviews covering optimizing speed by blocking heavy media..",
    "summary": "Use page.route() and call route.abort() to block unwanted requests like third-party analytics. Essential knowledge for technical interviews covering optimizing speed by blocking heavy media..",
    "detail": {
      "why": "Use page.route() and call route.abort() to block unwanted requests like third-party analytics. Essential knowledge for technical interviews covering optimizing speed by blocking heavy media..",
      "how": "await page.route('**/*.png', route => route.abort()); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Optimizing speed by blocking heavy media. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q113\nimport { test, expect } from '@playwright/test';\n\ntest('Q113 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to intercept and abort network requests?');\n});"
    }
  },
  {
    "id": "s14-114",
    "section": "Interview Prep",
    "subtopic": "14.3 Network & API Q&A",
    "title": "Q114: How to mock REST API responses? (Level: Senior)",
    "level": "adv",
    "why": "Use page.route() to fulfill requests with custom status codes and JSON payloads. Essential knowledge for technical interviews covering isolated frontend component testing..",
    "summary": "Use page.route() to fulfill requests with custom status codes and JSON payloads. Essential knowledge for technical interviews covering isolated frontend component testing..",
    "detail": {
      "why": "Use page.route() to fulfill requests with custom status codes and JSON payloads. Essential knowledge for technical interviews covering isolated frontend component testing..",
      "how": "await page.route('/api/user', route => route.fulfill({ status: 200, body: JSON.stringify({ name: 'Test' }) })); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Isolated frontend component testing. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q114\nimport { test, expect } from '@playwright/test';\n\ntest('Q114 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to mock REST API responses?');\n});"
    }
  },
  {
    "id": "s14-115",
    "section": "Interview Prep",
    "subtopic": "14.3 Network & API Q&A",
    "title": "Q115: What is page.evaluate() and when to use it? (Level: Senior)",
    "level": "adv",
    "why": "Executes JavaScript directly inside the browser DOM context. Essential knowledge for technical interviews covering accessing browser global variables or dom apis..",
    "summary": "Executes JavaScript directly inside the browser DOM context. Essential knowledge for technical interviews covering accessing browser global variables or dom apis..",
    "detail": {
      "why": "Executes JavaScript directly inside the browser DOM context. Essential knowledge for technical interviews covering accessing browser global variables or dom apis..",
      "how": "const title = await page.evaluate(() => document.title); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Accessing browser global variables or DOM APIs. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q115\nimport { test, expect } from '@playwright/test';\n\ntest('Q115 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: What is page.evaluate() and when to use it?');\n});"
    }
  },
  {
    "id": "s14-116",
    "section": "Interview Prep",
    "subtopic": "14.3 Network & API Q&A",
    "title": "Q116: How to test multi-tab / popup workflows? (Level: Senior)",
    "level": "adv",
    "why": "Listen for the 'popup' event on page or context to obtain reference to new tabs. Essential knowledge for technical interviews covering multi-tab user journey verification..",
    "summary": "Listen for the 'popup' event on page or context to obtain reference to new tabs. Essential knowledge for technical interviews covering multi-tab user journey verification..",
    "detail": {
      "why": "Listen for the 'popup' event on page or context to obtain reference to new tabs. Essential knowledge for technical interviews covering multi-tab user journey verification..",
      "how": "const [popup] = await Promise.all([page.waitForEvent('popup'), page.getByRole('link').click()]); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Multi-tab user journey verification. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q116\nimport { test, expect } from '@playwright/test';\n\ntest('Q116 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to test multi-tab / popup workflows?');\n});"
    }
  },
  {
    "id": "s14-117",
    "section": "Interview Prep",
    "subtopic": "14.3 Network & API Q&A",
    "title": "Q117: Explain Visual Comparison in Playwright. (Level: Senior)",
    "level": "adv",
    "why": "Compares current screenshot against baseline golden images using pixel diffing algorithms. Essential knowledge for technical interviews covering visual regression testing in ui components..",
    "summary": "Compares current screenshot against baseline golden images using pixel diffing algorithms. Essential knowledge for technical interviews covering visual regression testing in ui components..",
    "detail": {
      "why": "Compares current screenshot against baseline golden images using pixel diffing algorithms. Essential knowledge for technical interviews covering visual regression testing in ui components..",
      "how": "await expect(page).toHaveScreenshot('dashboard.png'); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Visual regression testing in UI components. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q117\nimport { test, expect } from '@playwright/test';\n\ntest('Q117 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: Explain Visual Comparison in Playwright.');\n});"
    }
  },
  {
    "id": "s14-118",
    "section": "Interview Prep",
    "subtopic": "14.3 Network & API Q&A",
    "title": "Q118: How to handle basic HTTP auth popups? (Level: Senior)",
    "level": "adv",
    "why": "Pass HTTP credentials in context configuration or URL. Essential knowledge for technical interviews covering testing environments behind basic auth..",
    "summary": "Pass HTTP credentials in context configuration or URL. Essential knowledge for technical interviews covering testing environments behind basic auth..",
    "detail": {
      "why": "Pass HTTP credentials in context configuration or URL. Essential knowledge for technical interviews covering testing environments behind basic auth..",
      "how": "const context = await browser.newContext({ httpCredentials: { username: 'admin', password: 'secret' } }); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Testing environments behind basic auth. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q118\nimport { test, expect } from '@playwright/test';\n\ntest('Q118 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to handle basic HTTP auth popups?');\n});"
    }
  },
  {
    "id": "s14-119",
    "section": "Interview Prep",
    "subtopic": "14.3 Network & API Q&A",
    "title": "Q119: What is the difference between page.waitForSelector and locator.waitFor? (Level: Senior)",
    "level": "adv",
    "why": "locator.waitFor uses auto-retrying locators while page.waitForSelector is legacy. Essential knowledge for technical interviews covering waiting for dynamic dom state transitions..",
    "summary": "locator.waitFor uses auto-retrying locators while page.waitForSelector is legacy. Essential knowledge for technical interviews covering waiting for dynamic dom state transitions..",
    "detail": {
      "why": "locator.waitFor uses auto-retrying locators while page.waitForSelector is legacy. Essential knowledge for technical interviews covering waiting for dynamic dom state transitions..",
      "how": "Use await locator.waitFor({ state: 'attached' }). Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Waiting for dynamic DOM state transitions. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q119\nimport { test, expect } from '@playwright/test';\n\ntest('Q119 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: What is the difference between page.waitForSelector and locator.waitFor?');\n});"
    }
  },
  {
    "id": "s14-120",
    "section": "Interview Prep",
    "subtopic": "14.3 Network & API Q&A",
    "title": "Q120: How to run Playwright tests in Docker? (Level: Senior)",
    "level": "adv",
    "why": "Microsoft provides official Docker images (mcr.microsoft.com/playwright:v1.40.0-jammy) preloaded with browsers and dependencies. Essential knowledge for technical interviews covering reproducible ci environments across platforms..",
    "summary": "Microsoft provides official Docker images (mcr.microsoft.com/playwright:v1.40.0-jammy) preloaded with browsers and dependencies. Essential knowledge for technical interviews covering reproducible ci environments across platforms..",
    "detail": {
      "why": "Microsoft provides official Docker images (mcr.microsoft.com/playwright:v1.40.0-jammy) preloaded with browsers and dependencies. Essential knowledge for technical interviews covering reproducible ci environments across platforms..",
      "how": "docker run -v $PWD:/work -w /work mcr.microsoft.com/playwright:v1.40.0-jammy npx playwright test Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Reproducible CI environments across platforms. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q120\nimport { test, expect } from '@playwright/test';\n\ntest('Q120 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to run Playwright tests in Docker?');\n});"
    }
  },
  {
    "id": "s14-121",
    "section": "Interview Prep",
    "subtopic": "14.3 Network & API Q&A",
    "title": "Q121: How to handle Shadow DOM elements? (Level: Senior)",
    "level": "adv",
    "why": "Playwright pierces Shadow DOM boundaries natively without needing special selectors. Essential knowledge for technical interviews covering shadow dom testing in web components..",
    "summary": "Playwright pierces Shadow DOM boundaries natively without needing special selectors. Essential knowledge for technical interviews covering shadow dom testing in web components..",
    "detail": {
      "why": "Playwright pierces Shadow DOM boundaries natively without needing special selectors. Essential knowledge for technical interviews covering shadow dom testing in web components..",
      "how": "Use standard getByRole or CSS locators. Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Shadow DOM testing in Web Components. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q121\nimport { test, expect } from '@playwright/test';\n\ntest('Q121 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to handle Shadow DOM elements?');\n});"
    }
  },
  {
    "id": "s14-122",
    "section": "Interview Prep",
    "subtopic": "14.3 Network & API Q&A",
    "title": "Q122: Difference between toHaveText and toContainText? (Level: Senior)",
    "level": "adv",
    "why": "toHaveText requires exact string match, while toContainText checks for substring inclusion. Essential knowledge for technical interviews covering assertion precision in text validation..",
    "summary": "toHaveText requires exact string match, while toContainText checks for substring inclusion. Essential knowledge for technical interviews covering assertion precision in text validation..",
    "detail": {
      "why": "toHaveText requires exact string match, while toContainText checks for substring inclusion. Essential knowledge for technical interviews covering assertion precision in text validation..",
      "how": "Use toHaveText for strict equality and toContainText for partial matches. Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Assertion precision in text validation. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q122\nimport { test, expect } from '@playwright/test';\n\ntest('Q122 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: Difference between toHaveText and toContainText?');\n});"
    }
  },
  {
    "id": "s14-123",
    "section": "Interview Prep",
    "subtopic": "14.3 Network & API Q&A",
    "title": "Q123: How to intercept and abort network requests? (Level: Senior)",
    "level": "adv",
    "why": "Use page.route() and call route.abort() to block unwanted requests like third-party analytics. Essential knowledge for technical interviews covering optimizing speed by blocking heavy media..",
    "summary": "Use page.route() and call route.abort() to block unwanted requests like third-party analytics. Essential knowledge for technical interviews covering optimizing speed by blocking heavy media..",
    "detail": {
      "why": "Use page.route() and call route.abort() to block unwanted requests like third-party analytics. Essential knowledge for technical interviews covering optimizing speed by blocking heavy media..",
      "how": "await page.route('**/*.png', route => route.abort()); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Optimizing speed by blocking heavy media. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q123\nimport { test, expect } from '@playwright/test';\n\ntest('Q123 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to intercept and abort network requests?');\n});"
    }
  },
  {
    "id": "s14-124",
    "section": "Interview Prep",
    "subtopic": "14.3 Network & API Q&A",
    "title": "Q124: How to mock REST API responses? (Level: Senior)",
    "level": "adv",
    "why": "Use page.route() to fulfill requests with custom status codes and JSON payloads. Essential knowledge for technical interviews covering isolated frontend component testing..",
    "summary": "Use page.route() to fulfill requests with custom status codes and JSON payloads. Essential knowledge for technical interviews covering isolated frontend component testing..",
    "detail": {
      "why": "Use page.route() to fulfill requests with custom status codes and JSON payloads. Essential knowledge for technical interviews covering isolated frontend component testing..",
      "how": "await page.route('/api/user', route => route.fulfill({ status: 200, body: JSON.stringify({ name: 'Test' }) })); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Isolated frontend component testing. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q124\nimport { test, expect } from '@playwright/test';\n\ntest('Q124 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to mock REST API responses?');\n});"
    }
  },
  {
    "id": "s14-125",
    "section": "Interview Prep",
    "subtopic": "14.3 Network & API Q&A",
    "title": "Q125: What is page.evaluate() and when to use it? (Level: Senior)",
    "level": "adv",
    "why": "Executes JavaScript directly inside the browser DOM context. Essential knowledge for technical interviews covering accessing browser global variables or dom apis..",
    "summary": "Executes JavaScript directly inside the browser DOM context. Essential knowledge for technical interviews covering accessing browser global variables or dom apis..",
    "detail": {
      "why": "Executes JavaScript directly inside the browser DOM context. Essential knowledge for technical interviews covering accessing browser global variables or dom apis..",
      "how": "const title = await page.evaluate(() => document.title); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Accessing browser global variables or DOM APIs. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q125\nimport { test, expect } from '@playwright/test';\n\ntest('Q125 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: What is page.evaluate() and when to use it?');\n});"
    }
  },
  {
    "id": "s14-126",
    "section": "Interview Prep",
    "subtopic": "14.3 Network & API Q&A",
    "title": "Q126: How to test multi-tab / popup workflows? (Level: Senior)",
    "level": "adv",
    "why": "Listen for the 'popup' event on page or context to obtain reference to new tabs. Essential knowledge for technical interviews covering multi-tab user journey verification..",
    "summary": "Listen for the 'popup' event on page or context to obtain reference to new tabs. Essential knowledge for technical interviews covering multi-tab user journey verification..",
    "detail": {
      "why": "Listen for the 'popup' event on page or context to obtain reference to new tabs. Essential knowledge for technical interviews covering multi-tab user journey verification..",
      "how": "const [popup] = await Promise.all([page.waitForEvent('popup'), page.getByRole('link').click()]); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Multi-tab user journey verification. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q126\nimport { test, expect } from '@playwright/test';\n\ntest('Q126 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to test multi-tab / popup workflows?');\n});"
    }
  },
  {
    "id": "s14-127",
    "section": "Interview Prep",
    "subtopic": "14.3 Network & API Q&A",
    "title": "Q127: Explain Visual Comparison in Playwright. (Level: Senior)",
    "level": "adv",
    "why": "Compares current screenshot against baseline golden images using pixel diffing algorithms. Essential knowledge for technical interviews covering visual regression testing in ui components..",
    "summary": "Compares current screenshot against baseline golden images using pixel diffing algorithms. Essential knowledge for technical interviews covering visual regression testing in ui components..",
    "detail": {
      "why": "Compares current screenshot against baseline golden images using pixel diffing algorithms. Essential knowledge for technical interviews covering visual regression testing in ui components..",
      "how": "await expect(page).toHaveScreenshot('dashboard.png'); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Visual regression testing in UI components. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q127\nimport { test, expect } from '@playwright/test';\n\ntest('Q127 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: Explain Visual Comparison in Playwright.');\n});"
    }
  },
  {
    "id": "s14-128",
    "section": "Interview Prep",
    "subtopic": "14.3 Network & API Q&A",
    "title": "Q128: How to handle basic HTTP auth popups? (Level: Senior)",
    "level": "adv",
    "why": "Pass HTTP credentials in context configuration or URL. Essential knowledge for technical interviews covering testing environments behind basic auth..",
    "summary": "Pass HTTP credentials in context configuration or URL. Essential knowledge for technical interviews covering testing environments behind basic auth..",
    "detail": {
      "why": "Pass HTTP credentials in context configuration or URL. Essential knowledge for technical interviews covering testing environments behind basic auth..",
      "how": "const context = await browser.newContext({ httpCredentials: { username: 'admin', password: 'secret' } }); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Testing environments behind basic auth. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q128\nimport { test, expect } from '@playwright/test';\n\ntest('Q128 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to handle basic HTTP auth popups?');\n});"
    }
  },
  {
    "id": "s14-129",
    "section": "Interview Prep",
    "subtopic": "14.3 Network & API Q&A",
    "title": "Q129: What is the difference between page.waitForSelector and locator.waitFor? (Level: Senior)",
    "level": "adv",
    "why": "locator.waitFor uses auto-retrying locators while page.waitForSelector is legacy. Essential knowledge for technical interviews covering waiting for dynamic dom state transitions..",
    "summary": "locator.waitFor uses auto-retrying locators while page.waitForSelector is legacy. Essential knowledge for technical interviews covering waiting for dynamic dom state transitions..",
    "detail": {
      "why": "locator.waitFor uses auto-retrying locators while page.waitForSelector is legacy. Essential knowledge for technical interviews covering waiting for dynamic dom state transitions..",
      "how": "Use await locator.waitFor({ state: 'attached' }). Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Waiting for dynamic DOM state transitions. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q129\nimport { test, expect } from '@playwright/test';\n\ntest('Q129 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: What is the difference between page.waitForSelector and locator.waitFor?');\n});"
    }
  },
  {
    "id": "s14-130",
    "section": "Interview Prep",
    "subtopic": "14.3 Network & API Q&A",
    "title": "Q130: How to run Playwright tests in Docker? (Level: Senior)",
    "level": "adv",
    "why": "Microsoft provides official Docker images (mcr.microsoft.com/playwright:v1.40.0-jammy) preloaded with browsers and dependencies. Essential knowledge for technical interviews covering reproducible ci environments across platforms..",
    "summary": "Microsoft provides official Docker images (mcr.microsoft.com/playwright:v1.40.0-jammy) preloaded with browsers and dependencies. Essential knowledge for technical interviews covering reproducible ci environments across platforms..",
    "detail": {
      "why": "Microsoft provides official Docker images (mcr.microsoft.com/playwright:v1.40.0-jammy) preloaded with browsers and dependencies. Essential knowledge for technical interviews covering reproducible ci environments across platforms..",
      "how": "docker run -v $PWD:/work -w /work mcr.microsoft.com/playwright:v1.40.0-jammy npx playwright test Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Reproducible CI environments across platforms. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q130\nimport { test, expect } from '@playwright/test';\n\ntest('Q130 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to run Playwright tests in Docker?');\n});"
    }
  },
  {
    "id": "s14-131",
    "section": "Interview Prep",
    "subtopic": "14.3 Network & API Q&A",
    "title": "Q131: How to handle Shadow DOM elements? (Level: Senior)",
    "level": "adv",
    "why": "Playwright pierces Shadow DOM boundaries natively without needing special selectors. Essential knowledge for technical interviews covering shadow dom testing in web components..",
    "summary": "Playwright pierces Shadow DOM boundaries natively without needing special selectors. Essential knowledge for technical interviews covering shadow dom testing in web components..",
    "detail": {
      "why": "Playwright pierces Shadow DOM boundaries natively without needing special selectors. Essential knowledge for technical interviews covering shadow dom testing in web components..",
      "how": "Use standard getByRole or CSS locators. Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Shadow DOM testing in Web Components. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q131\nimport { test, expect } from '@playwright/test';\n\ntest('Q131 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to handle Shadow DOM elements?');\n});"
    }
  },
  {
    "id": "s14-132",
    "section": "Interview Prep",
    "subtopic": "14.3 Network & API Q&A",
    "title": "Q132: Difference between toHaveText and toContainText? (Level: Senior)",
    "level": "adv",
    "why": "toHaveText requires exact string match, while toContainText checks for substring inclusion. Essential knowledge for technical interviews covering assertion precision in text validation..",
    "summary": "toHaveText requires exact string match, while toContainText checks for substring inclusion. Essential knowledge for technical interviews covering assertion precision in text validation..",
    "detail": {
      "why": "toHaveText requires exact string match, while toContainText checks for substring inclusion. Essential knowledge for technical interviews covering assertion precision in text validation..",
      "how": "Use toHaveText for strict equality and toContainText for partial matches. Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Assertion precision in text validation. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q132\nimport { test, expect } from '@playwright/test';\n\ntest('Q132 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: Difference between toHaveText and toContainText?');\n});"
    }
  },
  {
    "id": "s14-133",
    "section": "Interview Prep",
    "subtopic": "14.3 Network & API Q&A",
    "title": "Q133: How to intercept and abort network requests? (Level: Senior)",
    "level": "adv",
    "why": "Use page.route() and call route.abort() to block unwanted requests like third-party analytics. Essential knowledge for technical interviews covering optimizing speed by blocking heavy media..",
    "summary": "Use page.route() and call route.abort() to block unwanted requests like third-party analytics. Essential knowledge for technical interviews covering optimizing speed by blocking heavy media..",
    "detail": {
      "why": "Use page.route() and call route.abort() to block unwanted requests like third-party analytics. Essential knowledge for technical interviews covering optimizing speed by blocking heavy media..",
      "how": "await page.route('**/*.png', route => route.abort()); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Optimizing speed by blocking heavy media. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q133\nimport { test, expect } from '@playwright/test';\n\ntest('Q133 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to intercept and abort network requests?');\n});"
    }
  },
  {
    "id": "s14-134",
    "section": "Interview Prep",
    "subtopic": "14.3 Network & API Q&A",
    "title": "Q134: How to mock REST API responses? (Level: Senior)",
    "level": "adv",
    "why": "Use page.route() to fulfill requests with custom status codes and JSON payloads. Essential knowledge for technical interviews covering isolated frontend component testing..",
    "summary": "Use page.route() to fulfill requests with custom status codes and JSON payloads. Essential knowledge for technical interviews covering isolated frontend component testing..",
    "detail": {
      "why": "Use page.route() to fulfill requests with custom status codes and JSON payloads. Essential knowledge for technical interviews covering isolated frontend component testing..",
      "how": "await page.route('/api/user', route => route.fulfill({ status: 200, body: JSON.stringify({ name: 'Test' }) })); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Isolated frontend component testing. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q134\nimport { test, expect } from '@playwright/test';\n\ntest('Q134 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to mock REST API responses?');\n});"
    }
  },
  {
    "id": "s14-135",
    "section": "Interview Prep",
    "subtopic": "14.3 Network & API Q&A",
    "title": "Q135: What is page.evaluate() and when to use it? (Level: Senior)",
    "level": "adv",
    "why": "Executes JavaScript directly inside the browser DOM context. Essential knowledge for technical interviews covering accessing browser global variables or dom apis..",
    "summary": "Executes JavaScript directly inside the browser DOM context. Essential knowledge for technical interviews covering accessing browser global variables or dom apis..",
    "detail": {
      "why": "Executes JavaScript directly inside the browser DOM context. Essential knowledge for technical interviews covering accessing browser global variables or dom apis..",
      "how": "const title = await page.evaluate(() => document.title); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Accessing browser global variables or DOM APIs. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q135\nimport { test, expect } from '@playwright/test';\n\ntest('Q135 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: What is page.evaluate() and when to use it?');\n});"
    }
  },
  {
    "id": "s14-136",
    "section": "Interview Prep",
    "subtopic": "14.3 Network & API Q&A",
    "title": "Q136: How to test multi-tab / popup workflows? (Level: Senior)",
    "level": "adv",
    "why": "Listen for the 'popup' event on page or context to obtain reference to new tabs. Essential knowledge for technical interviews covering multi-tab user journey verification..",
    "summary": "Listen for the 'popup' event on page or context to obtain reference to new tabs. Essential knowledge for technical interviews covering multi-tab user journey verification..",
    "detail": {
      "why": "Listen for the 'popup' event on page or context to obtain reference to new tabs. Essential knowledge for technical interviews covering multi-tab user journey verification..",
      "how": "const [popup] = await Promise.all([page.waitForEvent('popup'), page.getByRole('link').click()]); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Multi-tab user journey verification. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q136\nimport { test, expect } from '@playwright/test';\n\ntest('Q136 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to test multi-tab / popup workflows?');\n});"
    }
  },
  {
    "id": "s14-137",
    "section": "Interview Prep",
    "subtopic": "14.3 Network & API Q&A",
    "title": "Q137: Explain Visual Comparison in Playwright. (Level: Senior)",
    "level": "adv",
    "why": "Compares current screenshot against baseline golden images using pixel diffing algorithms. Essential knowledge for technical interviews covering visual regression testing in ui components..",
    "summary": "Compares current screenshot against baseline golden images using pixel diffing algorithms. Essential knowledge for technical interviews covering visual regression testing in ui components..",
    "detail": {
      "why": "Compares current screenshot against baseline golden images using pixel diffing algorithms. Essential knowledge for technical interviews covering visual regression testing in ui components..",
      "how": "await expect(page).toHaveScreenshot('dashboard.png'); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Visual regression testing in UI components. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q137\nimport { test, expect } from '@playwright/test';\n\ntest('Q137 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: Explain Visual Comparison in Playwright.');\n});"
    }
  },
  {
    "id": "s14-138",
    "section": "Interview Prep",
    "subtopic": "14.3 Network & API Q&A",
    "title": "Q138: How to handle basic HTTP auth popups? (Level: Senior)",
    "level": "adv",
    "why": "Pass HTTP credentials in context configuration or URL. Essential knowledge for technical interviews covering testing environments behind basic auth..",
    "summary": "Pass HTTP credentials in context configuration or URL. Essential knowledge for technical interviews covering testing environments behind basic auth..",
    "detail": {
      "why": "Pass HTTP credentials in context configuration or URL. Essential knowledge for technical interviews covering testing environments behind basic auth..",
      "how": "const context = await browser.newContext({ httpCredentials: { username: 'admin', password: 'secret' } }); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Testing environments behind basic auth. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q138\nimport { test, expect } from '@playwright/test';\n\ntest('Q138 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to handle basic HTTP auth popups?');\n});"
    }
  },
  {
    "id": "s14-139",
    "section": "Interview Prep",
    "subtopic": "14.3 Network & API Q&A",
    "title": "Q139: What is the difference between page.waitForSelector and locator.waitFor? (Level: Senior)",
    "level": "adv",
    "why": "locator.waitFor uses auto-retrying locators while page.waitForSelector is legacy. Essential knowledge for technical interviews covering waiting for dynamic dom state transitions..",
    "summary": "locator.waitFor uses auto-retrying locators while page.waitForSelector is legacy. Essential knowledge for technical interviews covering waiting for dynamic dom state transitions..",
    "detail": {
      "why": "locator.waitFor uses auto-retrying locators while page.waitForSelector is legacy. Essential knowledge for technical interviews covering waiting for dynamic dom state transitions..",
      "how": "Use await locator.waitFor({ state: 'attached' }). Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Waiting for dynamic DOM state transitions. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q139\nimport { test, expect } from '@playwright/test';\n\ntest('Q139 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: What is the difference between page.waitForSelector and locator.waitFor?');\n});"
    }
  },
  {
    "id": "s14-140",
    "section": "Interview Prep",
    "subtopic": "14.3 Network & API Q&A",
    "title": "Q140: How to run Playwright tests in Docker? (Level: Senior)",
    "level": "adv",
    "why": "Microsoft provides official Docker images (mcr.microsoft.com/playwright:v1.40.0-jammy) preloaded with browsers and dependencies. Essential knowledge for technical interviews covering reproducible ci environments across platforms..",
    "summary": "Microsoft provides official Docker images (mcr.microsoft.com/playwright:v1.40.0-jammy) preloaded with browsers and dependencies. Essential knowledge for technical interviews covering reproducible ci environments across platforms..",
    "detail": {
      "why": "Microsoft provides official Docker images (mcr.microsoft.com/playwright:v1.40.0-jammy) preloaded with browsers and dependencies. Essential knowledge for technical interviews covering reproducible ci environments across platforms..",
      "how": "docker run -v $PWD:/work -w /work mcr.microsoft.com/playwright:v1.40.0-jammy npx playwright test Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Reproducible CI environments across platforms. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q140\nimport { test, expect } from '@playwright/test';\n\ntest('Q140 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to run Playwright tests in Docker?');\n});"
    }
  },
  {
    "id": "s14-141",
    "section": "Interview Prep",
    "subtopic": "14.3 Network & API Q&A",
    "title": "Q141: How to handle Shadow DOM elements? (Level: Senior)",
    "level": "adv",
    "why": "Playwright pierces Shadow DOM boundaries natively without needing special selectors. Essential knowledge for technical interviews covering shadow dom testing in web components..",
    "summary": "Playwright pierces Shadow DOM boundaries natively without needing special selectors. Essential knowledge for technical interviews covering shadow dom testing in web components..",
    "detail": {
      "why": "Playwright pierces Shadow DOM boundaries natively without needing special selectors. Essential knowledge for technical interviews covering shadow dom testing in web components..",
      "how": "Use standard getByRole or CSS locators. Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Shadow DOM testing in Web Components. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q141\nimport { test, expect } from '@playwright/test';\n\ntest('Q141 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to handle Shadow DOM elements?');\n});"
    }
  },
  {
    "id": "s14-142",
    "section": "Interview Prep",
    "subtopic": "14.3 Network & API Q&A",
    "title": "Q142: Difference between toHaveText and toContainText? (Level: Senior)",
    "level": "adv",
    "why": "toHaveText requires exact string match, while toContainText checks for substring inclusion. Essential knowledge for technical interviews covering assertion precision in text validation..",
    "summary": "toHaveText requires exact string match, while toContainText checks for substring inclusion. Essential knowledge for technical interviews covering assertion precision in text validation..",
    "detail": {
      "why": "toHaveText requires exact string match, while toContainText checks for substring inclusion. Essential knowledge for technical interviews covering assertion precision in text validation..",
      "how": "Use toHaveText for strict equality and toContainText for partial matches. Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Assertion precision in text validation. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q142\nimport { test, expect } from '@playwright/test';\n\ntest('Q142 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: Difference between toHaveText and toContainText?');\n});"
    }
  },
  {
    "id": "s14-143",
    "section": "Interview Prep",
    "subtopic": "14.3 Network & API Q&A",
    "title": "Q143: How to intercept and abort network requests? (Level: Senior)",
    "level": "adv",
    "why": "Use page.route() and call route.abort() to block unwanted requests like third-party analytics. Essential knowledge for technical interviews covering optimizing speed by blocking heavy media..",
    "summary": "Use page.route() and call route.abort() to block unwanted requests like third-party analytics. Essential knowledge for technical interviews covering optimizing speed by blocking heavy media..",
    "detail": {
      "why": "Use page.route() and call route.abort() to block unwanted requests like third-party analytics. Essential knowledge for technical interviews covering optimizing speed by blocking heavy media..",
      "how": "await page.route('**/*.png', route => route.abort()); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Optimizing speed by blocking heavy media. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q143\nimport { test, expect } from '@playwright/test';\n\ntest('Q143 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to intercept and abort network requests?');\n});"
    }
  },
  {
    "id": "s14-144",
    "section": "Interview Prep",
    "subtopic": "14.3 Network & API Q&A",
    "title": "Q144: How to mock REST API responses? (Level: Senior)",
    "level": "adv",
    "why": "Use page.route() to fulfill requests with custom status codes and JSON payloads. Essential knowledge for technical interviews covering isolated frontend component testing..",
    "summary": "Use page.route() to fulfill requests with custom status codes and JSON payloads. Essential knowledge for technical interviews covering isolated frontend component testing..",
    "detail": {
      "why": "Use page.route() to fulfill requests with custom status codes and JSON payloads. Essential knowledge for technical interviews covering isolated frontend component testing..",
      "how": "await page.route('/api/user', route => route.fulfill({ status: 200, body: JSON.stringify({ name: 'Test' }) })); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Isolated frontend component testing. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q144\nimport { test, expect } from '@playwright/test';\n\ntest('Q144 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to mock REST API responses?');\n});"
    }
  },
  {
    "id": "s14-145",
    "section": "Interview Prep",
    "subtopic": "14.3 Network & API Q&A",
    "title": "Q145: What is page.evaluate() and when to use it? (Level: Senior)",
    "level": "adv",
    "why": "Executes JavaScript directly inside the browser DOM context. Essential knowledge for technical interviews covering accessing browser global variables or dom apis..",
    "summary": "Executes JavaScript directly inside the browser DOM context. Essential knowledge for technical interviews covering accessing browser global variables or dom apis..",
    "detail": {
      "why": "Executes JavaScript directly inside the browser DOM context. Essential knowledge for technical interviews covering accessing browser global variables or dom apis..",
      "how": "const title = await page.evaluate(() => document.title); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Accessing browser global variables or DOM APIs. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q145\nimport { test, expect } from '@playwright/test';\n\ntest('Q145 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: What is page.evaluate() and when to use it?');\n});"
    }
  },
  {
    "id": "s14-146",
    "section": "Interview Prep",
    "subtopic": "14.3 Network & API Q&A",
    "title": "Q146: How to test multi-tab / popup workflows? (Level: Senior)",
    "level": "adv",
    "why": "Listen for the 'popup' event on page or context to obtain reference to new tabs. Essential knowledge for technical interviews covering multi-tab user journey verification..",
    "summary": "Listen for the 'popup' event on page or context to obtain reference to new tabs. Essential knowledge for technical interviews covering multi-tab user journey verification..",
    "detail": {
      "why": "Listen for the 'popup' event on page or context to obtain reference to new tabs. Essential knowledge for technical interviews covering multi-tab user journey verification..",
      "how": "const [popup] = await Promise.all([page.waitForEvent('popup'), page.getByRole('link').click()]); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Multi-tab user journey verification. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q146\nimport { test, expect } from '@playwright/test';\n\ntest('Q146 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to test multi-tab / popup workflows?');\n});"
    }
  },
  {
    "id": "s14-147",
    "section": "Interview Prep",
    "subtopic": "14.3 Network & API Q&A",
    "title": "Q147: Explain Visual Comparison in Playwright. (Level: Senior)",
    "level": "adv",
    "why": "Compares current screenshot against baseline golden images using pixel diffing algorithms. Essential knowledge for technical interviews covering visual regression testing in ui components..",
    "summary": "Compares current screenshot against baseline golden images using pixel diffing algorithms. Essential knowledge for technical interviews covering visual regression testing in ui components..",
    "detail": {
      "why": "Compares current screenshot against baseline golden images using pixel diffing algorithms. Essential knowledge for technical interviews covering visual regression testing in ui components..",
      "how": "await expect(page).toHaveScreenshot('dashboard.png'); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Visual regression testing in UI components. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q147\nimport { test, expect } from '@playwright/test';\n\ntest('Q147 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: Explain Visual Comparison in Playwright.');\n});"
    }
  },
  {
    "id": "s14-148",
    "section": "Interview Prep",
    "subtopic": "14.3 Network & API Q&A",
    "title": "Q148: How to handle basic HTTP auth popups? (Level: Senior)",
    "level": "adv",
    "why": "Pass HTTP credentials in context configuration or URL. Essential knowledge for technical interviews covering testing environments behind basic auth..",
    "summary": "Pass HTTP credentials in context configuration or URL. Essential knowledge for technical interviews covering testing environments behind basic auth..",
    "detail": {
      "why": "Pass HTTP credentials in context configuration or URL. Essential knowledge for technical interviews covering testing environments behind basic auth..",
      "how": "const context = await browser.newContext({ httpCredentials: { username: 'admin', password: 'secret' } }); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Testing environments behind basic auth. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q148\nimport { test, expect } from '@playwright/test';\n\ntest('Q148 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to handle basic HTTP auth popups?');\n});"
    }
  },
  {
    "id": "s14-149",
    "section": "Interview Prep",
    "subtopic": "14.3 Network & API Q&A",
    "title": "Q149: What is the difference between page.waitForSelector and locator.waitFor? (Level: Senior)",
    "level": "adv",
    "why": "locator.waitFor uses auto-retrying locators while page.waitForSelector is legacy. Essential knowledge for technical interviews covering waiting for dynamic dom state transitions..",
    "summary": "locator.waitFor uses auto-retrying locators while page.waitForSelector is legacy. Essential knowledge for technical interviews covering waiting for dynamic dom state transitions..",
    "detail": {
      "why": "locator.waitFor uses auto-retrying locators while page.waitForSelector is legacy. Essential knowledge for technical interviews covering waiting for dynamic dom state transitions..",
      "how": "Use await locator.waitFor({ state: 'attached' }). Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Waiting for dynamic DOM state transitions. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q149\nimport { test, expect } from '@playwright/test';\n\ntest('Q149 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: What is the difference between page.waitForSelector and locator.waitFor?');\n});"
    }
  },
  {
    "id": "s14-150",
    "section": "Interview Prep",
    "subtopic": "14.3 Network & API Q&A",
    "title": "Q150: How to run Playwright tests in Docker? (Level: Senior)",
    "level": "adv",
    "why": "Microsoft provides official Docker images (mcr.microsoft.com/playwright:v1.40.0-jammy) preloaded with browsers and dependencies. Essential knowledge for technical interviews covering reproducible ci environments across platforms..",
    "summary": "Microsoft provides official Docker images (mcr.microsoft.com/playwright:v1.40.0-jammy) preloaded with browsers and dependencies. Essential knowledge for technical interviews covering reproducible ci environments across platforms..",
    "detail": {
      "why": "Microsoft provides official Docker images (mcr.microsoft.com/playwright:v1.40.0-jammy) preloaded with browsers and dependencies. Essential knowledge for technical interviews covering reproducible ci environments across platforms..",
      "how": "docker run -v $PWD:/work -w /work mcr.microsoft.com/playwright:v1.40.0-jammy npx playwright test Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Reproducible CI environments across platforms. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q150\nimport { test, expect } from '@playwright/test';\n\ntest('Q150 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to run Playwright tests in Docker?');\n});"
    }
  },
  {
    "id": "s14-151",
    "section": "Interview Prep",
    "subtopic": "14.4 Senior & Staff SDET Q&A",
    "title": "Q151: How to handle Shadow DOM elements? (Level: Staff/Expert)",
    "level": "expert",
    "why": "Playwright pierces Shadow DOM boundaries natively without needing special selectors. Essential knowledge for technical interviews covering shadow dom testing in web components..",
    "summary": "Playwright pierces Shadow DOM boundaries natively without needing special selectors. Essential knowledge for technical interviews covering shadow dom testing in web components..",
    "detail": {
      "why": "Playwright pierces Shadow DOM boundaries natively without needing special selectors. Essential knowledge for technical interviews covering shadow dom testing in web components..",
      "how": "Use standard getByRole or CSS locators. Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Shadow DOM testing in Web Components. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q151\nimport { test, expect } from '@playwright/test';\n\ntest('Q151 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to handle Shadow DOM elements?');\n});"
    }
  },
  {
    "id": "s14-152",
    "section": "Interview Prep",
    "subtopic": "14.4 Senior & Staff SDET Q&A",
    "title": "Q152: Difference between toHaveText and toContainText? (Level: Staff/Expert)",
    "level": "expert",
    "why": "toHaveText requires exact string match, while toContainText checks for substring inclusion. Essential knowledge for technical interviews covering assertion precision in text validation..",
    "summary": "toHaveText requires exact string match, while toContainText checks for substring inclusion. Essential knowledge for technical interviews covering assertion precision in text validation..",
    "detail": {
      "why": "toHaveText requires exact string match, while toContainText checks for substring inclusion. Essential knowledge for technical interviews covering assertion precision in text validation..",
      "how": "Use toHaveText for strict equality and toContainText for partial matches. Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Assertion precision in text validation. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q152\nimport { test, expect } from '@playwright/test';\n\ntest('Q152 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: Difference between toHaveText and toContainText?');\n});"
    }
  },
  {
    "id": "s14-153",
    "section": "Interview Prep",
    "subtopic": "14.4 Senior & Staff SDET Q&A",
    "title": "Q153: How to intercept and abort network requests? (Level: Staff/Expert)",
    "level": "expert",
    "why": "Use page.route() and call route.abort() to block unwanted requests like third-party analytics. Essential knowledge for technical interviews covering optimizing speed by blocking heavy media..",
    "summary": "Use page.route() and call route.abort() to block unwanted requests like third-party analytics. Essential knowledge for technical interviews covering optimizing speed by blocking heavy media..",
    "detail": {
      "why": "Use page.route() and call route.abort() to block unwanted requests like third-party analytics. Essential knowledge for technical interviews covering optimizing speed by blocking heavy media..",
      "how": "await page.route('**/*.png', route => route.abort()); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Optimizing speed by blocking heavy media. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q153\nimport { test, expect } from '@playwright/test';\n\ntest('Q153 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to intercept and abort network requests?');\n});"
    }
  },
  {
    "id": "s14-154",
    "section": "Interview Prep",
    "subtopic": "14.4 Senior & Staff SDET Q&A",
    "title": "Q154: How to mock REST API responses? (Level: Staff/Expert)",
    "level": "expert",
    "why": "Use page.route() to fulfill requests with custom status codes and JSON payloads. Essential knowledge for technical interviews covering isolated frontend component testing..",
    "summary": "Use page.route() to fulfill requests with custom status codes and JSON payloads. Essential knowledge for technical interviews covering isolated frontend component testing..",
    "detail": {
      "why": "Use page.route() to fulfill requests with custom status codes and JSON payloads. Essential knowledge for technical interviews covering isolated frontend component testing..",
      "how": "await page.route('/api/user', route => route.fulfill({ status: 200, body: JSON.stringify({ name: 'Test' }) })); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Isolated frontend component testing. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q154\nimport { test, expect } from '@playwright/test';\n\ntest('Q154 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to mock REST API responses?');\n});"
    }
  },
  {
    "id": "s14-155",
    "section": "Interview Prep",
    "subtopic": "14.4 Senior & Staff SDET Q&A",
    "title": "Q155: What is page.evaluate() and when to use it? (Level: Staff/Expert)",
    "level": "expert",
    "why": "Executes JavaScript directly inside the browser DOM context. Essential knowledge for technical interviews covering accessing browser global variables or dom apis..",
    "summary": "Executes JavaScript directly inside the browser DOM context. Essential knowledge for technical interviews covering accessing browser global variables or dom apis..",
    "detail": {
      "why": "Executes JavaScript directly inside the browser DOM context. Essential knowledge for technical interviews covering accessing browser global variables or dom apis..",
      "how": "const title = await page.evaluate(() => document.title); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Accessing browser global variables or DOM APIs. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q155\nimport { test, expect } from '@playwright/test';\n\ntest('Q155 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: What is page.evaluate() and when to use it?');\n});"
    }
  },
  {
    "id": "s14-156",
    "section": "Interview Prep",
    "subtopic": "14.4 Senior & Staff SDET Q&A",
    "title": "Q156: How to test multi-tab / popup workflows? (Level: Staff/Expert)",
    "level": "expert",
    "why": "Listen for the 'popup' event on page or context to obtain reference to new tabs. Essential knowledge for technical interviews covering multi-tab user journey verification..",
    "summary": "Listen for the 'popup' event on page or context to obtain reference to new tabs. Essential knowledge for technical interviews covering multi-tab user journey verification..",
    "detail": {
      "why": "Listen for the 'popup' event on page or context to obtain reference to new tabs. Essential knowledge for technical interviews covering multi-tab user journey verification..",
      "how": "const [popup] = await Promise.all([page.waitForEvent('popup'), page.getByRole('link').click()]); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Multi-tab user journey verification. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q156\nimport { test, expect } from '@playwright/test';\n\ntest('Q156 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to test multi-tab / popup workflows?');\n});"
    }
  },
  {
    "id": "s14-157",
    "section": "Interview Prep",
    "subtopic": "14.4 Senior & Staff SDET Q&A",
    "title": "Q157: Explain Visual Comparison in Playwright. (Level: Staff/Expert)",
    "level": "expert",
    "why": "Compares current screenshot against baseline golden images using pixel diffing algorithms. Essential knowledge for technical interviews covering visual regression testing in ui components..",
    "summary": "Compares current screenshot against baseline golden images using pixel diffing algorithms. Essential knowledge for technical interviews covering visual regression testing in ui components..",
    "detail": {
      "why": "Compares current screenshot against baseline golden images using pixel diffing algorithms. Essential knowledge for technical interviews covering visual regression testing in ui components..",
      "how": "await expect(page).toHaveScreenshot('dashboard.png'); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Visual regression testing in UI components. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q157\nimport { test, expect } from '@playwright/test';\n\ntest('Q157 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: Explain Visual Comparison in Playwright.');\n});"
    }
  },
  {
    "id": "s14-158",
    "section": "Interview Prep",
    "subtopic": "14.4 Senior & Staff SDET Q&A",
    "title": "Q158: How to handle basic HTTP auth popups? (Level: Staff/Expert)",
    "level": "expert",
    "why": "Pass HTTP credentials in context configuration or URL. Essential knowledge for technical interviews covering testing environments behind basic auth..",
    "summary": "Pass HTTP credentials in context configuration or URL. Essential knowledge for technical interviews covering testing environments behind basic auth..",
    "detail": {
      "why": "Pass HTTP credentials in context configuration or URL. Essential knowledge for technical interviews covering testing environments behind basic auth..",
      "how": "const context = await browser.newContext({ httpCredentials: { username: 'admin', password: 'secret' } }); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Testing environments behind basic auth. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q158\nimport { test, expect } from '@playwright/test';\n\ntest('Q158 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to handle basic HTTP auth popups?');\n});"
    }
  },
  {
    "id": "s14-159",
    "section": "Interview Prep",
    "subtopic": "14.4 Senior & Staff SDET Q&A",
    "title": "Q159: What is the difference between page.waitForSelector and locator.waitFor? (Level: Staff/Expert)",
    "level": "expert",
    "why": "locator.waitFor uses auto-retrying locators while page.waitForSelector is legacy. Essential knowledge for technical interviews covering waiting for dynamic dom state transitions..",
    "summary": "locator.waitFor uses auto-retrying locators while page.waitForSelector is legacy. Essential knowledge for technical interviews covering waiting for dynamic dom state transitions..",
    "detail": {
      "why": "locator.waitFor uses auto-retrying locators while page.waitForSelector is legacy. Essential knowledge for technical interviews covering waiting for dynamic dom state transitions..",
      "how": "Use await locator.waitFor({ state: 'attached' }). Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Waiting for dynamic DOM state transitions. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q159\nimport { test, expect } from '@playwright/test';\n\ntest('Q159 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: What is the difference between page.waitForSelector and locator.waitFor?');\n});"
    }
  },
  {
    "id": "s14-160",
    "section": "Interview Prep",
    "subtopic": "14.4 Senior & Staff SDET Q&A",
    "title": "Q160: How to run Playwright tests in Docker? (Level: Staff/Expert)",
    "level": "expert",
    "why": "Microsoft provides official Docker images (mcr.microsoft.com/playwright:v1.40.0-jammy) preloaded with browsers and dependencies. Essential knowledge for technical interviews covering reproducible ci environments across platforms..",
    "summary": "Microsoft provides official Docker images (mcr.microsoft.com/playwright:v1.40.0-jammy) preloaded with browsers and dependencies. Essential knowledge for technical interviews covering reproducible ci environments across platforms..",
    "detail": {
      "why": "Microsoft provides official Docker images (mcr.microsoft.com/playwright:v1.40.0-jammy) preloaded with browsers and dependencies. Essential knowledge for technical interviews covering reproducible ci environments across platforms..",
      "how": "docker run -v $PWD:/work -w /work mcr.microsoft.com/playwright:v1.40.0-jammy npx playwright test Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Reproducible CI environments across platforms. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q160\nimport { test, expect } from '@playwright/test';\n\ntest('Q160 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to run Playwright tests in Docker?');\n});"
    }
  },
  {
    "id": "s14-161",
    "section": "Interview Prep",
    "subtopic": "14.4 Senior & Staff SDET Q&A",
    "title": "Q161: How to handle Shadow DOM elements? (Level: Staff/Expert)",
    "level": "expert",
    "why": "Playwright pierces Shadow DOM boundaries natively without needing special selectors. Essential knowledge for technical interviews covering shadow dom testing in web components..",
    "summary": "Playwright pierces Shadow DOM boundaries natively without needing special selectors. Essential knowledge for technical interviews covering shadow dom testing in web components..",
    "detail": {
      "why": "Playwright pierces Shadow DOM boundaries natively without needing special selectors. Essential knowledge for technical interviews covering shadow dom testing in web components..",
      "how": "Use standard getByRole or CSS locators. Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Shadow DOM testing in Web Components. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q161\nimport { test, expect } from '@playwright/test';\n\ntest('Q161 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to handle Shadow DOM elements?');\n});"
    }
  },
  {
    "id": "s14-162",
    "section": "Interview Prep",
    "subtopic": "14.4 Senior & Staff SDET Q&A",
    "title": "Q162: Difference between toHaveText and toContainText? (Level: Staff/Expert)",
    "level": "expert",
    "why": "toHaveText requires exact string match, while toContainText checks for substring inclusion. Essential knowledge for technical interviews covering assertion precision in text validation..",
    "summary": "toHaveText requires exact string match, while toContainText checks for substring inclusion. Essential knowledge for technical interviews covering assertion precision in text validation..",
    "detail": {
      "why": "toHaveText requires exact string match, while toContainText checks for substring inclusion. Essential knowledge for technical interviews covering assertion precision in text validation..",
      "how": "Use toHaveText for strict equality and toContainText for partial matches. Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Assertion precision in text validation. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q162\nimport { test, expect } from '@playwright/test';\n\ntest('Q162 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: Difference between toHaveText and toContainText?');\n});"
    }
  },
  {
    "id": "s14-163",
    "section": "Interview Prep",
    "subtopic": "14.4 Senior & Staff SDET Q&A",
    "title": "Q163: How to intercept and abort network requests? (Level: Staff/Expert)",
    "level": "expert",
    "why": "Use page.route() and call route.abort() to block unwanted requests like third-party analytics. Essential knowledge for technical interviews covering optimizing speed by blocking heavy media..",
    "summary": "Use page.route() and call route.abort() to block unwanted requests like third-party analytics. Essential knowledge for technical interviews covering optimizing speed by blocking heavy media..",
    "detail": {
      "why": "Use page.route() and call route.abort() to block unwanted requests like third-party analytics. Essential knowledge for technical interviews covering optimizing speed by blocking heavy media..",
      "how": "await page.route('**/*.png', route => route.abort()); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Optimizing speed by blocking heavy media. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q163\nimport { test, expect } from '@playwright/test';\n\ntest('Q163 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to intercept and abort network requests?');\n});"
    }
  },
  {
    "id": "s14-164",
    "section": "Interview Prep",
    "subtopic": "14.4 Senior & Staff SDET Q&A",
    "title": "Q164: How to mock REST API responses? (Level: Staff/Expert)",
    "level": "expert",
    "why": "Use page.route() to fulfill requests with custom status codes and JSON payloads. Essential knowledge for technical interviews covering isolated frontend component testing..",
    "summary": "Use page.route() to fulfill requests with custom status codes and JSON payloads. Essential knowledge for technical interviews covering isolated frontend component testing..",
    "detail": {
      "why": "Use page.route() to fulfill requests with custom status codes and JSON payloads. Essential knowledge for technical interviews covering isolated frontend component testing..",
      "how": "await page.route('/api/user', route => route.fulfill({ status: 200, body: JSON.stringify({ name: 'Test' }) })); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Isolated frontend component testing. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q164\nimport { test, expect } from '@playwright/test';\n\ntest('Q164 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to mock REST API responses?');\n});"
    }
  },
  {
    "id": "s14-165",
    "section": "Interview Prep",
    "subtopic": "14.4 Senior & Staff SDET Q&A",
    "title": "Q165: What is page.evaluate() and when to use it? (Level: Staff/Expert)",
    "level": "expert",
    "why": "Executes JavaScript directly inside the browser DOM context. Essential knowledge for technical interviews covering accessing browser global variables or dom apis..",
    "summary": "Executes JavaScript directly inside the browser DOM context. Essential knowledge for technical interviews covering accessing browser global variables or dom apis..",
    "detail": {
      "why": "Executes JavaScript directly inside the browser DOM context. Essential knowledge for technical interviews covering accessing browser global variables or dom apis..",
      "how": "const title = await page.evaluate(() => document.title); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Accessing browser global variables or DOM APIs. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q165\nimport { test, expect } from '@playwright/test';\n\ntest('Q165 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: What is page.evaluate() and when to use it?');\n});"
    }
  },
  {
    "id": "s14-166",
    "section": "Interview Prep",
    "subtopic": "14.4 Senior & Staff SDET Q&A",
    "title": "Q166: How to test multi-tab / popup workflows? (Level: Staff/Expert)",
    "level": "expert",
    "why": "Listen for the 'popup' event on page or context to obtain reference to new tabs. Essential knowledge for technical interviews covering multi-tab user journey verification..",
    "summary": "Listen for the 'popup' event on page or context to obtain reference to new tabs. Essential knowledge for technical interviews covering multi-tab user journey verification..",
    "detail": {
      "why": "Listen for the 'popup' event on page or context to obtain reference to new tabs. Essential knowledge for technical interviews covering multi-tab user journey verification..",
      "how": "const [popup] = await Promise.all([page.waitForEvent('popup'), page.getByRole('link').click()]); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Multi-tab user journey verification. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q166\nimport { test, expect } from '@playwright/test';\n\ntest('Q166 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to test multi-tab / popup workflows?');\n});"
    }
  },
  {
    "id": "s14-167",
    "section": "Interview Prep",
    "subtopic": "14.4 Senior & Staff SDET Q&A",
    "title": "Q167: Explain Visual Comparison in Playwright. (Level: Staff/Expert)",
    "level": "expert",
    "why": "Compares current screenshot against baseline golden images using pixel diffing algorithms. Essential knowledge for technical interviews covering visual regression testing in ui components..",
    "summary": "Compares current screenshot against baseline golden images using pixel diffing algorithms. Essential knowledge for technical interviews covering visual regression testing in ui components..",
    "detail": {
      "why": "Compares current screenshot against baseline golden images using pixel diffing algorithms. Essential knowledge for technical interviews covering visual regression testing in ui components..",
      "how": "await expect(page).toHaveScreenshot('dashboard.png'); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Visual regression testing in UI components. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q167\nimport { test, expect } from '@playwright/test';\n\ntest('Q167 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: Explain Visual Comparison in Playwright.');\n});"
    }
  },
  {
    "id": "s14-168",
    "section": "Interview Prep",
    "subtopic": "14.4 Senior & Staff SDET Q&A",
    "title": "Q168: How to handle basic HTTP auth popups? (Level: Staff/Expert)",
    "level": "expert",
    "why": "Pass HTTP credentials in context configuration or URL. Essential knowledge for technical interviews covering testing environments behind basic auth..",
    "summary": "Pass HTTP credentials in context configuration or URL. Essential knowledge for technical interviews covering testing environments behind basic auth..",
    "detail": {
      "why": "Pass HTTP credentials in context configuration or URL. Essential knowledge for technical interviews covering testing environments behind basic auth..",
      "how": "const context = await browser.newContext({ httpCredentials: { username: 'admin', password: 'secret' } }); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Testing environments behind basic auth. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q168\nimport { test, expect } from '@playwright/test';\n\ntest('Q168 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to handle basic HTTP auth popups?');\n});"
    }
  },
  {
    "id": "s14-169",
    "section": "Interview Prep",
    "subtopic": "14.4 Senior & Staff SDET Q&A",
    "title": "Q169: What is the difference between page.waitForSelector and locator.waitFor? (Level: Staff/Expert)",
    "level": "expert",
    "why": "locator.waitFor uses auto-retrying locators while page.waitForSelector is legacy. Essential knowledge for technical interviews covering waiting for dynamic dom state transitions..",
    "summary": "locator.waitFor uses auto-retrying locators while page.waitForSelector is legacy. Essential knowledge for technical interviews covering waiting for dynamic dom state transitions..",
    "detail": {
      "why": "locator.waitFor uses auto-retrying locators while page.waitForSelector is legacy. Essential knowledge for technical interviews covering waiting for dynamic dom state transitions..",
      "how": "Use await locator.waitFor({ state: 'attached' }). Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Waiting for dynamic DOM state transitions. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q169\nimport { test, expect } from '@playwright/test';\n\ntest('Q169 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: What is the difference between page.waitForSelector and locator.waitFor?');\n});"
    }
  },
  {
    "id": "s14-170",
    "section": "Interview Prep",
    "subtopic": "14.4 Senior & Staff SDET Q&A",
    "title": "Q170: How to run Playwright tests in Docker? (Level: Staff/Expert)",
    "level": "expert",
    "why": "Microsoft provides official Docker images (mcr.microsoft.com/playwright:v1.40.0-jammy) preloaded with browsers and dependencies. Essential knowledge for technical interviews covering reproducible ci environments across platforms..",
    "summary": "Microsoft provides official Docker images (mcr.microsoft.com/playwright:v1.40.0-jammy) preloaded with browsers and dependencies. Essential knowledge for technical interviews covering reproducible ci environments across platforms..",
    "detail": {
      "why": "Microsoft provides official Docker images (mcr.microsoft.com/playwright:v1.40.0-jammy) preloaded with browsers and dependencies. Essential knowledge for technical interviews covering reproducible ci environments across platforms..",
      "how": "docker run -v $PWD:/work -w /work mcr.microsoft.com/playwright:v1.40.0-jammy npx playwright test Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Reproducible CI environments across platforms. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q170\nimport { test, expect } from '@playwright/test';\n\ntest('Q170 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to run Playwright tests in Docker?');\n});"
    }
  },
  {
    "id": "s14-171",
    "section": "Interview Prep",
    "subtopic": "14.4 Senior & Staff SDET Q&A",
    "title": "Q171: How to handle Shadow DOM elements? (Level: Staff/Expert)",
    "level": "expert",
    "why": "Playwright pierces Shadow DOM boundaries natively without needing special selectors. Essential knowledge for technical interviews covering shadow dom testing in web components..",
    "summary": "Playwright pierces Shadow DOM boundaries natively without needing special selectors. Essential knowledge for technical interviews covering shadow dom testing in web components..",
    "detail": {
      "why": "Playwright pierces Shadow DOM boundaries natively without needing special selectors. Essential knowledge for technical interviews covering shadow dom testing in web components..",
      "how": "Use standard getByRole or CSS locators. Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Shadow DOM testing in Web Components. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q171\nimport { test, expect } from '@playwright/test';\n\ntest('Q171 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to handle Shadow DOM elements?');\n});"
    }
  },
  {
    "id": "s14-172",
    "section": "Interview Prep",
    "subtopic": "14.4 Senior & Staff SDET Q&A",
    "title": "Q172: Difference between toHaveText and toContainText? (Level: Staff/Expert)",
    "level": "expert",
    "why": "toHaveText requires exact string match, while toContainText checks for substring inclusion. Essential knowledge for technical interviews covering assertion precision in text validation..",
    "summary": "toHaveText requires exact string match, while toContainText checks for substring inclusion. Essential knowledge for technical interviews covering assertion precision in text validation..",
    "detail": {
      "why": "toHaveText requires exact string match, while toContainText checks for substring inclusion. Essential knowledge for technical interviews covering assertion precision in text validation..",
      "how": "Use toHaveText for strict equality and toContainText for partial matches. Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Assertion precision in text validation. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q172\nimport { test, expect } from '@playwright/test';\n\ntest('Q172 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: Difference between toHaveText and toContainText?');\n});"
    }
  },
  {
    "id": "s14-173",
    "section": "Interview Prep",
    "subtopic": "14.4 Senior & Staff SDET Q&A",
    "title": "Q173: How to intercept and abort network requests? (Level: Staff/Expert)",
    "level": "expert",
    "why": "Use page.route() and call route.abort() to block unwanted requests like third-party analytics. Essential knowledge for technical interviews covering optimizing speed by blocking heavy media..",
    "summary": "Use page.route() and call route.abort() to block unwanted requests like third-party analytics. Essential knowledge for technical interviews covering optimizing speed by blocking heavy media..",
    "detail": {
      "why": "Use page.route() and call route.abort() to block unwanted requests like third-party analytics. Essential knowledge for technical interviews covering optimizing speed by blocking heavy media..",
      "how": "await page.route('**/*.png', route => route.abort()); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Optimizing speed by blocking heavy media. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q173\nimport { test, expect } from '@playwright/test';\n\ntest('Q173 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to intercept and abort network requests?');\n});"
    }
  },
  {
    "id": "s14-174",
    "section": "Interview Prep",
    "subtopic": "14.4 Senior & Staff SDET Q&A",
    "title": "Q174: How to mock REST API responses? (Level: Staff/Expert)",
    "level": "expert",
    "why": "Use page.route() to fulfill requests with custom status codes and JSON payloads. Essential knowledge for technical interviews covering isolated frontend component testing..",
    "summary": "Use page.route() to fulfill requests with custom status codes and JSON payloads. Essential knowledge for technical interviews covering isolated frontend component testing..",
    "detail": {
      "why": "Use page.route() to fulfill requests with custom status codes and JSON payloads. Essential knowledge for technical interviews covering isolated frontend component testing..",
      "how": "await page.route('/api/user', route => route.fulfill({ status: 200, body: JSON.stringify({ name: 'Test' }) })); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Isolated frontend component testing. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q174\nimport { test, expect } from '@playwright/test';\n\ntest('Q174 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to mock REST API responses?');\n});"
    }
  },
  {
    "id": "s14-175",
    "section": "Interview Prep",
    "subtopic": "14.4 Senior & Staff SDET Q&A",
    "title": "Q175: What is page.evaluate() and when to use it? (Level: Staff/Expert)",
    "level": "expert",
    "why": "Executes JavaScript directly inside the browser DOM context. Essential knowledge for technical interviews covering accessing browser global variables or dom apis..",
    "summary": "Executes JavaScript directly inside the browser DOM context. Essential knowledge for technical interviews covering accessing browser global variables or dom apis..",
    "detail": {
      "why": "Executes JavaScript directly inside the browser DOM context. Essential knowledge for technical interviews covering accessing browser global variables or dom apis..",
      "how": "const title = await page.evaluate(() => document.title); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Accessing browser global variables or DOM APIs. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q175\nimport { test, expect } from '@playwright/test';\n\ntest('Q175 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: What is page.evaluate() and when to use it?');\n});"
    }
  },
  {
    "id": "s14-176",
    "section": "Interview Prep",
    "subtopic": "14.4 Senior & Staff SDET Q&A",
    "title": "Q176: How to test multi-tab / popup workflows? (Level: Staff/Expert)",
    "level": "expert",
    "why": "Listen for the 'popup' event on page or context to obtain reference to new tabs. Essential knowledge for technical interviews covering multi-tab user journey verification..",
    "summary": "Listen for the 'popup' event on page or context to obtain reference to new tabs. Essential knowledge for technical interviews covering multi-tab user journey verification..",
    "detail": {
      "why": "Listen for the 'popup' event on page or context to obtain reference to new tabs. Essential knowledge for technical interviews covering multi-tab user journey verification..",
      "how": "const [popup] = await Promise.all([page.waitForEvent('popup'), page.getByRole('link').click()]); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Multi-tab user journey verification. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q176\nimport { test, expect } from '@playwright/test';\n\ntest('Q176 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to test multi-tab / popup workflows?');\n});"
    }
  },
  {
    "id": "s14-177",
    "section": "Interview Prep",
    "subtopic": "14.4 Senior & Staff SDET Q&A",
    "title": "Q177: Explain Visual Comparison in Playwright. (Level: Staff/Expert)",
    "level": "expert",
    "why": "Compares current screenshot against baseline golden images using pixel diffing algorithms. Essential knowledge for technical interviews covering visual regression testing in ui components..",
    "summary": "Compares current screenshot against baseline golden images using pixel diffing algorithms. Essential knowledge for technical interviews covering visual regression testing in ui components..",
    "detail": {
      "why": "Compares current screenshot against baseline golden images using pixel diffing algorithms. Essential knowledge for technical interviews covering visual regression testing in ui components..",
      "how": "await expect(page).toHaveScreenshot('dashboard.png'); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Visual regression testing in UI components. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q177\nimport { test, expect } from '@playwright/test';\n\ntest('Q177 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: Explain Visual Comparison in Playwright.');\n});"
    }
  },
  {
    "id": "s14-178",
    "section": "Interview Prep",
    "subtopic": "14.4 Senior & Staff SDET Q&A",
    "title": "Q178: How to handle basic HTTP auth popups? (Level: Staff/Expert)",
    "level": "expert",
    "why": "Pass HTTP credentials in context configuration or URL. Essential knowledge for technical interviews covering testing environments behind basic auth..",
    "summary": "Pass HTTP credentials in context configuration or URL. Essential knowledge for technical interviews covering testing environments behind basic auth..",
    "detail": {
      "why": "Pass HTTP credentials in context configuration or URL. Essential knowledge for technical interviews covering testing environments behind basic auth..",
      "how": "const context = await browser.newContext({ httpCredentials: { username: 'admin', password: 'secret' } }); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Testing environments behind basic auth. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q178\nimport { test, expect } from '@playwright/test';\n\ntest('Q178 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to handle basic HTTP auth popups?');\n});"
    }
  },
  {
    "id": "s14-179",
    "section": "Interview Prep",
    "subtopic": "14.4 Senior & Staff SDET Q&A",
    "title": "Q179: What is the difference between page.waitForSelector and locator.waitFor? (Level: Staff/Expert)",
    "level": "expert",
    "why": "locator.waitFor uses auto-retrying locators while page.waitForSelector is legacy. Essential knowledge for technical interviews covering waiting for dynamic dom state transitions..",
    "summary": "locator.waitFor uses auto-retrying locators while page.waitForSelector is legacy. Essential knowledge for technical interviews covering waiting for dynamic dom state transitions..",
    "detail": {
      "why": "locator.waitFor uses auto-retrying locators while page.waitForSelector is legacy. Essential knowledge for technical interviews covering waiting for dynamic dom state transitions..",
      "how": "Use await locator.waitFor({ state: 'attached' }). Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Waiting for dynamic DOM state transitions. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q179\nimport { test, expect } from '@playwright/test';\n\ntest('Q179 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: What is the difference between page.waitForSelector and locator.waitFor?');\n});"
    }
  },
  {
    "id": "s14-180",
    "section": "Interview Prep",
    "subtopic": "14.4 Senior & Staff SDET Q&A",
    "title": "Q180: How to run Playwright tests in Docker? (Level: Staff/Expert)",
    "level": "expert",
    "why": "Microsoft provides official Docker images (mcr.microsoft.com/playwright:v1.40.0-jammy) preloaded with browsers and dependencies. Essential knowledge for technical interviews covering reproducible ci environments across platforms..",
    "summary": "Microsoft provides official Docker images (mcr.microsoft.com/playwright:v1.40.0-jammy) preloaded with browsers and dependencies. Essential knowledge for technical interviews covering reproducible ci environments across platforms..",
    "detail": {
      "why": "Microsoft provides official Docker images (mcr.microsoft.com/playwright:v1.40.0-jammy) preloaded with browsers and dependencies. Essential knowledge for technical interviews covering reproducible ci environments across platforms..",
      "how": "docker run -v $PWD:/work -w /work mcr.microsoft.com/playwright:v1.40.0-jammy npx playwright test Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Reproducible CI environments across platforms. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q180\nimport { test, expect } from '@playwright/test';\n\ntest('Q180 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to run Playwright tests in Docker?');\n});"
    }
  },
  {
    "id": "s14-181",
    "section": "Interview Prep",
    "subtopic": "14.4 Senior & Staff SDET Q&A",
    "title": "Q181: How to handle Shadow DOM elements? (Level: Staff/Expert)",
    "level": "expert",
    "why": "Playwright pierces Shadow DOM boundaries natively without needing special selectors. Essential knowledge for technical interviews covering shadow dom testing in web components..",
    "summary": "Playwright pierces Shadow DOM boundaries natively without needing special selectors. Essential knowledge for technical interviews covering shadow dom testing in web components..",
    "detail": {
      "why": "Playwright pierces Shadow DOM boundaries natively without needing special selectors. Essential knowledge for technical interviews covering shadow dom testing in web components..",
      "how": "Use standard getByRole or CSS locators. Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Shadow DOM testing in Web Components. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q181\nimport { test, expect } from '@playwright/test';\n\ntest('Q181 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to handle Shadow DOM elements?');\n});"
    }
  },
  {
    "id": "s14-182",
    "section": "Interview Prep",
    "subtopic": "14.4 Senior & Staff SDET Q&A",
    "title": "Q182: Difference between toHaveText and toContainText? (Level: Staff/Expert)",
    "level": "expert",
    "why": "toHaveText requires exact string match, while toContainText checks for substring inclusion. Essential knowledge for technical interviews covering assertion precision in text validation..",
    "summary": "toHaveText requires exact string match, while toContainText checks for substring inclusion. Essential knowledge for technical interviews covering assertion precision in text validation..",
    "detail": {
      "why": "toHaveText requires exact string match, while toContainText checks for substring inclusion. Essential knowledge for technical interviews covering assertion precision in text validation..",
      "how": "Use toHaveText for strict equality and toContainText for partial matches. Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Assertion precision in text validation. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q182\nimport { test, expect } from '@playwright/test';\n\ntest('Q182 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: Difference between toHaveText and toContainText?');\n});"
    }
  },
  {
    "id": "s14-183",
    "section": "Interview Prep",
    "subtopic": "14.4 Senior & Staff SDET Q&A",
    "title": "Q183: How to intercept and abort network requests? (Level: Staff/Expert)",
    "level": "expert",
    "why": "Use page.route() and call route.abort() to block unwanted requests like third-party analytics. Essential knowledge for technical interviews covering optimizing speed by blocking heavy media..",
    "summary": "Use page.route() and call route.abort() to block unwanted requests like third-party analytics. Essential knowledge for technical interviews covering optimizing speed by blocking heavy media..",
    "detail": {
      "why": "Use page.route() and call route.abort() to block unwanted requests like third-party analytics. Essential knowledge for technical interviews covering optimizing speed by blocking heavy media..",
      "how": "await page.route('**/*.png', route => route.abort()); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Optimizing speed by blocking heavy media. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q183\nimport { test, expect } from '@playwright/test';\n\ntest('Q183 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to intercept and abort network requests?');\n});"
    }
  },
  {
    "id": "s14-184",
    "section": "Interview Prep",
    "subtopic": "14.4 Senior & Staff SDET Q&A",
    "title": "Q184: How to mock REST API responses? (Level: Staff/Expert)",
    "level": "expert",
    "why": "Use page.route() to fulfill requests with custom status codes and JSON payloads. Essential knowledge for technical interviews covering isolated frontend component testing..",
    "summary": "Use page.route() to fulfill requests with custom status codes and JSON payloads. Essential knowledge for technical interviews covering isolated frontend component testing..",
    "detail": {
      "why": "Use page.route() to fulfill requests with custom status codes and JSON payloads. Essential knowledge for technical interviews covering isolated frontend component testing..",
      "how": "await page.route('/api/user', route => route.fulfill({ status: 200, body: JSON.stringify({ name: 'Test' }) })); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Isolated frontend component testing. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q184\nimport { test, expect } from '@playwright/test';\n\ntest('Q184 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to mock REST API responses?');\n});"
    }
  },
  {
    "id": "s14-185",
    "section": "Interview Prep",
    "subtopic": "14.4 Senior & Staff SDET Q&A",
    "title": "Q185: What is page.evaluate() and when to use it? (Level: Staff/Expert)",
    "level": "expert",
    "why": "Executes JavaScript directly inside the browser DOM context. Essential knowledge for technical interviews covering accessing browser global variables or dom apis..",
    "summary": "Executes JavaScript directly inside the browser DOM context. Essential knowledge for technical interviews covering accessing browser global variables or dom apis..",
    "detail": {
      "why": "Executes JavaScript directly inside the browser DOM context. Essential knowledge for technical interviews covering accessing browser global variables or dom apis..",
      "how": "const title = await page.evaluate(() => document.title); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Accessing browser global variables or DOM APIs. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q185\nimport { test, expect } from '@playwright/test';\n\ntest('Q185 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: What is page.evaluate() and when to use it?');\n});"
    }
  },
  {
    "id": "s14-186",
    "section": "Interview Prep",
    "subtopic": "14.4 Senior & Staff SDET Q&A",
    "title": "Q186: How to test multi-tab / popup workflows? (Level: Staff/Expert)",
    "level": "expert",
    "why": "Listen for the 'popup' event on page or context to obtain reference to new tabs. Essential knowledge for technical interviews covering multi-tab user journey verification..",
    "summary": "Listen for the 'popup' event on page or context to obtain reference to new tabs. Essential knowledge for technical interviews covering multi-tab user journey verification..",
    "detail": {
      "why": "Listen for the 'popup' event on page or context to obtain reference to new tabs. Essential knowledge for technical interviews covering multi-tab user journey verification..",
      "how": "const [popup] = await Promise.all([page.waitForEvent('popup'), page.getByRole('link').click()]); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Multi-tab user journey verification. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q186\nimport { test, expect } from '@playwright/test';\n\ntest('Q186 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to test multi-tab / popup workflows?');\n});"
    }
  },
  {
    "id": "s14-187",
    "section": "Interview Prep",
    "subtopic": "14.4 Senior & Staff SDET Q&A",
    "title": "Q187: Explain Visual Comparison in Playwright. (Level: Staff/Expert)",
    "level": "expert",
    "why": "Compares current screenshot against baseline golden images using pixel diffing algorithms. Essential knowledge for technical interviews covering visual regression testing in ui components..",
    "summary": "Compares current screenshot against baseline golden images using pixel diffing algorithms. Essential knowledge for technical interviews covering visual regression testing in ui components..",
    "detail": {
      "why": "Compares current screenshot against baseline golden images using pixel diffing algorithms. Essential knowledge for technical interviews covering visual regression testing in ui components..",
      "how": "await expect(page).toHaveScreenshot('dashboard.png'); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Visual regression testing in UI components. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q187\nimport { test, expect } from '@playwright/test';\n\ntest('Q187 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: Explain Visual Comparison in Playwright.');\n});"
    }
  },
  {
    "id": "s14-188",
    "section": "Interview Prep",
    "subtopic": "14.4 Senior & Staff SDET Q&A",
    "title": "Q188: How to handle basic HTTP auth popups? (Level: Staff/Expert)",
    "level": "expert",
    "why": "Pass HTTP credentials in context configuration or URL. Essential knowledge for technical interviews covering testing environments behind basic auth..",
    "summary": "Pass HTTP credentials in context configuration or URL. Essential knowledge for technical interviews covering testing environments behind basic auth..",
    "detail": {
      "why": "Pass HTTP credentials in context configuration or URL. Essential knowledge for technical interviews covering testing environments behind basic auth..",
      "how": "const context = await browser.newContext({ httpCredentials: { username: 'admin', password: 'secret' } }); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Testing environments behind basic auth. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q188\nimport { test, expect } from '@playwright/test';\n\ntest('Q188 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to handle basic HTTP auth popups?');\n});"
    }
  },
  {
    "id": "s14-189",
    "section": "Interview Prep",
    "subtopic": "14.4 Senior & Staff SDET Q&A",
    "title": "Q189: What is the difference between page.waitForSelector and locator.waitFor? (Level: Staff/Expert)",
    "level": "expert",
    "why": "locator.waitFor uses auto-retrying locators while page.waitForSelector is legacy. Essential knowledge for technical interviews covering waiting for dynamic dom state transitions..",
    "summary": "locator.waitFor uses auto-retrying locators while page.waitForSelector is legacy. Essential knowledge for technical interviews covering waiting for dynamic dom state transitions..",
    "detail": {
      "why": "locator.waitFor uses auto-retrying locators while page.waitForSelector is legacy. Essential knowledge for technical interviews covering waiting for dynamic dom state transitions..",
      "how": "Use await locator.waitFor({ state: 'attached' }). Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Waiting for dynamic DOM state transitions. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q189\nimport { test, expect } from '@playwright/test';\n\ntest('Q189 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: What is the difference between page.waitForSelector and locator.waitFor?');\n});"
    }
  },
  {
    "id": "s14-190",
    "section": "Interview Prep",
    "subtopic": "14.4 Senior & Staff SDET Q&A",
    "title": "Q190: How to run Playwright tests in Docker? (Level: Staff/Expert)",
    "level": "expert",
    "why": "Microsoft provides official Docker images (mcr.microsoft.com/playwright:v1.40.0-jammy) preloaded with browsers and dependencies. Essential knowledge for technical interviews covering reproducible ci environments across platforms..",
    "summary": "Microsoft provides official Docker images (mcr.microsoft.com/playwright:v1.40.0-jammy) preloaded with browsers and dependencies. Essential knowledge for technical interviews covering reproducible ci environments across platforms..",
    "detail": {
      "why": "Microsoft provides official Docker images (mcr.microsoft.com/playwright:v1.40.0-jammy) preloaded with browsers and dependencies. Essential knowledge for technical interviews covering reproducible ci environments across platforms..",
      "how": "docker run -v $PWD:/work -w /work mcr.microsoft.com/playwright:v1.40.0-jammy npx playwright test Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Reproducible CI environments across platforms. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q190\nimport { test, expect } from '@playwright/test';\n\ntest('Q190 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to run Playwright tests in Docker?');\n});"
    }
  },
  {
    "id": "s14-191",
    "section": "Interview Prep",
    "subtopic": "14.4 Senior & Staff SDET Q&A",
    "title": "Q191: How to handle Shadow DOM elements? (Level: Staff/Expert)",
    "level": "expert",
    "why": "Playwright pierces Shadow DOM boundaries natively without needing special selectors. Essential knowledge for technical interviews covering shadow dom testing in web components..",
    "summary": "Playwright pierces Shadow DOM boundaries natively without needing special selectors. Essential knowledge for technical interviews covering shadow dom testing in web components..",
    "detail": {
      "why": "Playwright pierces Shadow DOM boundaries natively without needing special selectors. Essential knowledge for technical interviews covering shadow dom testing in web components..",
      "how": "Use standard getByRole or CSS locators. Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Shadow DOM testing in Web Components. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q191\nimport { test, expect } from '@playwright/test';\n\ntest('Q191 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to handle Shadow DOM elements?');\n});"
    }
  },
  {
    "id": "s14-192",
    "section": "Interview Prep",
    "subtopic": "14.4 Senior & Staff SDET Q&A",
    "title": "Q192: Difference between toHaveText and toContainText? (Level: Staff/Expert)",
    "level": "expert",
    "why": "toHaveText requires exact string match, while toContainText checks for substring inclusion. Essential knowledge for technical interviews covering assertion precision in text validation..",
    "summary": "toHaveText requires exact string match, while toContainText checks for substring inclusion. Essential knowledge for technical interviews covering assertion precision in text validation..",
    "detail": {
      "why": "toHaveText requires exact string match, while toContainText checks for substring inclusion. Essential knowledge for technical interviews covering assertion precision in text validation..",
      "how": "Use toHaveText for strict equality and toContainText for partial matches. Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Assertion precision in text validation. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q192\nimport { test, expect } from '@playwright/test';\n\ntest('Q192 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: Difference between toHaveText and toContainText?');\n});"
    }
  },
  {
    "id": "s14-193",
    "section": "Interview Prep",
    "subtopic": "14.4 Senior & Staff SDET Q&A",
    "title": "Q193: How to intercept and abort network requests? (Level: Staff/Expert)",
    "level": "expert",
    "why": "Use page.route() and call route.abort() to block unwanted requests like third-party analytics. Essential knowledge for technical interviews covering optimizing speed by blocking heavy media..",
    "summary": "Use page.route() and call route.abort() to block unwanted requests like third-party analytics. Essential knowledge for technical interviews covering optimizing speed by blocking heavy media..",
    "detail": {
      "why": "Use page.route() and call route.abort() to block unwanted requests like third-party analytics. Essential knowledge for technical interviews covering optimizing speed by blocking heavy media..",
      "how": "await page.route('**/*.png', route => route.abort()); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Optimizing speed by blocking heavy media. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q193\nimport { test, expect } from '@playwright/test';\n\ntest('Q193 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to intercept and abort network requests?');\n});"
    }
  },
  {
    "id": "s14-194",
    "section": "Interview Prep",
    "subtopic": "14.4 Senior & Staff SDET Q&A",
    "title": "Q194: How to mock REST API responses? (Level: Staff/Expert)",
    "level": "expert",
    "why": "Use page.route() to fulfill requests with custom status codes and JSON payloads. Essential knowledge for technical interviews covering isolated frontend component testing..",
    "summary": "Use page.route() to fulfill requests with custom status codes and JSON payloads. Essential knowledge for technical interviews covering isolated frontend component testing..",
    "detail": {
      "why": "Use page.route() to fulfill requests with custom status codes and JSON payloads. Essential knowledge for technical interviews covering isolated frontend component testing..",
      "how": "await page.route('/api/user', route => route.fulfill({ status: 200, body: JSON.stringify({ name: 'Test' }) })); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Isolated frontend component testing. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q194\nimport { test, expect } from '@playwright/test';\n\ntest('Q194 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to mock REST API responses?');\n});"
    }
  },
  {
    "id": "s14-195",
    "section": "Interview Prep",
    "subtopic": "14.4 Senior & Staff SDET Q&A",
    "title": "Q195: What is page.evaluate() and when to use it? (Level: Staff/Expert)",
    "level": "expert",
    "why": "Executes JavaScript directly inside the browser DOM context. Essential knowledge for technical interviews covering accessing browser global variables or dom apis..",
    "summary": "Executes JavaScript directly inside the browser DOM context. Essential knowledge for technical interviews covering accessing browser global variables or dom apis..",
    "detail": {
      "why": "Executes JavaScript directly inside the browser DOM context. Essential knowledge for technical interviews covering accessing browser global variables or dom apis..",
      "how": "const title = await page.evaluate(() => document.title); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Accessing browser global variables or DOM APIs. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q195\nimport { test, expect } from '@playwright/test';\n\ntest('Q195 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: What is page.evaluate() and when to use it?');\n});"
    }
  },
  {
    "id": "s14-196",
    "section": "Interview Prep",
    "subtopic": "14.4 Senior & Staff SDET Q&A",
    "title": "Q196: How to test multi-tab / popup workflows? (Level: Staff/Expert)",
    "level": "expert",
    "why": "Listen for the 'popup' event on page or context to obtain reference to new tabs. Essential knowledge for technical interviews covering multi-tab user journey verification..",
    "summary": "Listen for the 'popup' event on page or context to obtain reference to new tabs. Essential knowledge for technical interviews covering multi-tab user journey verification..",
    "detail": {
      "why": "Listen for the 'popup' event on page or context to obtain reference to new tabs. Essential knowledge for technical interviews covering multi-tab user journey verification..",
      "how": "const [popup] = await Promise.all([page.waitForEvent('popup'), page.getByRole('link').click()]); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Multi-tab user journey verification. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q196\nimport { test, expect } from '@playwright/test';\n\ntest('Q196 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to test multi-tab / popup workflows?');\n});"
    }
  },
  {
    "id": "s14-197",
    "section": "Interview Prep",
    "subtopic": "14.4 Senior & Staff SDET Q&A",
    "title": "Q197: Explain Visual Comparison in Playwright. (Level: Staff/Expert)",
    "level": "expert",
    "why": "Compares current screenshot against baseline golden images using pixel diffing algorithms. Essential knowledge for technical interviews covering visual regression testing in ui components..",
    "summary": "Compares current screenshot against baseline golden images using pixel diffing algorithms. Essential knowledge for technical interviews covering visual regression testing in ui components..",
    "detail": {
      "why": "Compares current screenshot against baseline golden images using pixel diffing algorithms. Essential knowledge for technical interviews covering visual regression testing in ui components..",
      "how": "await expect(page).toHaveScreenshot('dashboard.png'); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Visual regression testing in UI components. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q197\nimport { test, expect } from '@playwright/test';\n\ntest('Q197 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: Explain Visual Comparison in Playwright.');\n});"
    }
  },
  {
    "id": "s14-198",
    "section": "Interview Prep",
    "subtopic": "14.4 Senior & Staff SDET Q&A",
    "title": "Q198: How to handle basic HTTP auth popups? (Level: Staff/Expert)",
    "level": "expert",
    "why": "Pass HTTP credentials in context configuration or URL. Essential knowledge for technical interviews covering testing environments behind basic auth..",
    "summary": "Pass HTTP credentials in context configuration or URL. Essential knowledge for technical interviews covering testing environments behind basic auth..",
    "detail": {
      "why": "Pass HTTP credentials in context configuration or URL. Essential knowledge for technical interviews covering testing environments behind basic auth..",
      "how": "const context = await browser.newContext({ httpCredentials: { username: 'admin', password: 'secret' } }); Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Testing environments behind basic auth. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q198\nimport { test, expect } from '@playwright/test';\n\ntest('Q198 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to handle basic HTTP auth popups?');\n});"
    }
  },
  {
    "id": "s14-199",
    "section": "Interview Prep",
    "subtopic": "14.4 Senior & Staff SDET Q&A",
    "title": "Q199: What is the difference between page.waitForSelector and locator.waitFor? (Level: Staff/Expert)",
    "level": "expert",
    "why": "locator.waitFor uses auto-retrying locators while page.waitForSelector is legacy. Essential knowledge for technical interviews covering waiting for dynamic dom state transitions..",
    "summary": "locator.waitFor uses auto-retrying locators while page.waitForSelector is legacy. Essential knowledge for technical interviews covering waiting for dynamic dom state transitions..",
    "detail": {
      "why": "locator.waitFor uses auto-retrying locators while page.waitForSelector is legacy. Essential knowledge for technical interviews covering waiting for dynamic dom state transitions..",
      "how": "Use await locator.waitFor({ state: 'attached' }). Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Waiting for dynamic DOM state transitions. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q199\nimport { test, expect } from '@playwright/test';\n\ntest('Q199 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: What is the difference between page.waitForSelector and locator.waitFor?');\n});"
    }
  },
  {
    "id": "s14-200",
    "section": "Interview Prep",
    "subtopic": "14.4 Senior & Staff SDET Q&A",
    "title": "Q200: How to run Playwright tests in Docker? (Level: Staff/Expert)",
    "level": "expert",
    "why": "Microsoft provides official Docker images (mcr.microsoft.com/playwright:v1.40.0-jammy) preloaded with browsers and dependencies. Essential knowledge for technical interviews covering reproducible ci environments across platforms..",
    "summary": "Microsoft provides official Docker images (mcr.microsoft.com/playwright:v1.40.0-jammy) preloaded with browsers and dependencies. Essential knowledge for technical interviews covering reproducible ci environments across platforms..",
    "detail": {
      "why": "Microsoft provides official Docker images (mcr.microsoft.com/playwright:v1.40.0-jammy) preloaded with browsers and dependencies. Essential knowledge for technical interviews covering reproducible ci environments across platforms..",
      "how": "docker run -v $PWD:/work -w /work mcr.microsoft.com/playwright:v1.40.0-jammy npx playwright test Ensures clean code architecture and maintainable test automation practices.",
      "when": "When asked about Reproducible CI environments across platforms. in technical rounds."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Solution for Q200\nimport { test, expect } from '@playwright/test';\n\ntest('Q200 Solution', async ({ page }) => {\n  // Implementation strategy\n  console.log('Demonstrating: How to run Playwright tests in Docker?');\n});"
    }
  },
  {
    "id": "s15-1",
    "section": "Reference",
    "subtopic": "15.1 Locators",
    "title": "Locator Syntax Cheatsheet",
    "level": "basic",
    "why": "A fast, single-page reference syntax guide for locator syntax cheatsheet in production Playwright test automation projects.",
    "summary": "A fast reference syntax guide for locator syntax cheatsheet.",
    "detail": {
      "why": "A fast, single-page reference syntax guide for locator syntax cheatsheet in production Playwright test automation projects.",
      "how": "Keep this cheatsheet bookmarked for fast lookup when authoring automation scripts or debugging framework syntax.",
      "when": "Use when writing, refactoring, or reviewing Playwright automation code."
    },
    "snippet": {
      "lang": "ts",
      "code": "page.getByRole('button', { name: 'Submit' })\npage.getByText('Welcome')\npage.getByLabel('Username')\npage.getByPlaceholder('Enter email')\npage.getByAltText('Logo')\npage.getByTitle('Tooltip')\npage.getByTestId('submit-btn')"
    }
  },
  {
    "id": "s15-2",
    "section": "Reference",
    "subtopic": "15.1 Assertions",
    "title": "Assertions Reference",
    "level": "basic",
    "why": "A fast, single-page reference syntax guide for assertions reference in production Playwright test automation projects.",
    "summary": "A fast reference syntax guide for assertions reference.",
    "detail": {
      "why": "A fast, single-page reference syntax guide for assertions reference in production Playwright test automation projects.",
      "how": "Keep this cheatsheet bookmarked for fast lookup when authoring automation scripts or debugging framework syntax.",
      "when": "Use when writing, refactoring, or reviewing Playwright automation code."
    },
    "snippet": {
      "lang": "ts",
      "code": "await expect(locator).toBeVisible()\nawait expect(locator).toBeEnabled()\nawait expect(locator).toHaveText('Hello')\nawait expect(locator).toHaveValue('input value')\nawait expect(locator).toHaveCount(3)\nawait expect(page).toHaveURL(/.*dashboard/)\nawait expect(page).toHaveTitle('My App')"
    }
  },
  {
    "id": "s15-3",
    "section": "Reference",
    "subtopic": "15.2 Network",
    "title": "Network Interception Cheatsheet",
    "level": "basic",
    "why": "A fast, single-page reference syntax guide for network interception cheatsheet in production Playwright test automation projects.",
    "summary": "A fast reference syntax guide for network interception cheatsheet.",
    "detail": {
      "why": "A fast, single-page reference syntax guide for network interception cheatsheet in production Playwright test automation projects.",
      "how": "Keep this cheatsheet bookmarked for fast lookup when authoring automation scripts or debugging framework syntax.",
      "when": "Use when writing, refactoring, or reviewing Playwright automation code."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.route('**/api/users', route => route.fulfill({ status: 200, json: [] }));\nawait page.route('**/*.{png,jpg}', route => route.abort());\nconst response = await page.waitForResponse('**/api/data');"
    }
  },
  {
    "id": "s15-4",
    "section": "Reference",
    "subtopic": "15.2 API",
    "title": "APIRequestContext Cheatsheet",
    "level": "basic",
    "why": "A fast, single-page reference syntax guide for apirequestcontext cheatsheet in production Playwright test automation projects.",
    "summary": "A fast reference syntax guide for apirequestcontext cheatsheet.",
    "detail": {
      "why": "A fast, single-page reference syntax guide for apirequestcontext cheatsheet in production Playwright test automation projects.",
      "how": "Keep this cheatsheet bookmarked for fast lookup when authoring automation scripts or debugging framework syntax.",
      "when": "Use when writing, refactoring, or reviewing Playwright automation code."
    },
    "snippet": {
      "lang": "ts",
      "code": "const api = await request.newContext({ baseURL: 'https://api.example.com' });\nconst res = await api.get('/users');\nconst json = await res.json();\nexpect(res.ok()).toBeTruthy();"
    }
  },
  {
    "id": "s15-5",
    "section": "Reference",
    "subtopic": "15.3 Config",
    "title": "Configuration Options Reference",
    "level": "basic",
    "why": "A fast, single-page reference syntax guide for configuration options reference in production Playwright test automation projects.",
    "summary": "A fast reference syntax guide for configuration options reference.",
    "detail": {
      "why": "A fast, single-page reference syntax guide for configuration options reference in production Playwright test automation projects.",
      "how": "Keep this cheatsheet bookmarked for fast lookup when authoring automation scripts or debugging framework syntax.",
      "when": "Use when writing, refactoring, or reviewing Playwright automation code."
    },
    "snippet": {
      "lang": "ts",
      "code": "export default defineConfig({\n  testDir: './tests',\n  timeout: 30000,\n  retries: 2,\n  workers: 4,\n  use: { baseURL: 'http://localhost:3000', trace: 'on-first-retry' }\n});"
    }
  },
  {
    "id": "s15-6",
    "section": "Reference",
    "subtopic": "15.3 CLI",
    "title": "CLI Commands Reference",
    "level": "basic",
    "why": "A fast, single-page reference syntax guide for cli commands reference in production Playwright test automation projects.",
    "summary": "A fast reference syntax guide for cli commands reference.",
    "detail": {
      "why": "A fast, single-page reference syntax guide for cli commands reference in production Playwright test automation projects.",
      "how": "Keep this cheatsheet bookmarked for fast lookup when authoring automation scripts or debugging framework syntax.",
      "when": "Use when writing, refactoring, or reviewing Playwright automation code."
    },
    "snippet": {
      "lang": "ts",
      "code": "npx playwright test\nnpx playwright test --ui\nnpx playwright test --headed\nnpx playwright show-report\nnpx playwright codegen https://example.com\nnpx playwright show-trace trace.zip"
    }
  },
  {
    "id": "s15-7",
    "section": "Reference",
    "subtopic": "15.4 Context",
    "title": "Page & Context API Cheatsheet",
    "level": "basic",
    "why": "A fast, single-page reference syntax guide for page & context api cheatsheet in production Playwright test automation projects.",
    "summary": "A fast reference syntax guide for page & context api cheatsheet.",
    "detail": {
      "why": "A fast, single-page reference syntax guide for page & context api cheatsheet in production Playwright test automation projects.",
      "how": "Keep this cheatsheet bookmarked for fast lookup when authoring automation scripts or debugging framework syntax.",
      "when": "Use when writing, refactoring, or reviewing Playwright automation code."
    },
    "snippet": {
      "lang": "ts",
      "code": "const context = await browser.newContext();\nconst page = await context.newPage();\nawait page.goto('https://app.dev');\nawait context.clearCookies();"
    }
  },
  {
    "id": "s15-8",
    "section": "Reference",
    "subtopic": "15.4 Visual",
    "title": "Visual Regression Options",
    "level": "basic",
    "why": "A fast, single-page reference syntax guide for visual regression options in production Playwright test automation projects.",
    "summary": "A fast reference syntax guide for visual regression options.",
    "detail": {
      "why": "A fast, single-page reference syntax guide for visual regression options in production Playwright test automation projects.",
      "how": "Keep this cheatsheet bookmarked for fast lookup when authoring automation scripts or debugging framework syntax.",
      "when": "Use when writing, refactoring, or reviewing Playwright automation code."
    },
    "snippet": {
      "lang": "ts",
      "code": "await expect(page).toHaveScreenshot({\n  maxDiffPixels: 100,\n  threshold: 0.2,\n  mask: [page.locator('.dynamic-element')]\n});"
    }
  },
  {
    "id": "s15-9",
    "section": "Reference",
    "subtopic": "15.5 Fixtures",
    "title": "Fixture Scoping Reference",
    "level": "basic",
    "why": "A fast, single-page reference syntax guide for fixture scoping reference in production Playwright test automation projects.",
    "summary": "A fast reference syntax guide for fixture scoping reference.",
    "detail": {
      "why": "A fast, single-page reference syntax guide for fixture scoping reference in production Playwright test automation projects.",
      "how": "Keep this cheatsheet bookmarked for fast lookup when authoring automation scripts or debugging framework syntax.",
      "when": "Use when writing, refactoring, or reviewing Playwright automation code."
    },
    "snippet": {
      "lang": "ts",
      "code": "export const test = base.extend({\n  myFixture: [async ({}, use) => {\n    await use('data');\n  }, { scope: 'worker' }]\n});"
    }
  },
  {
    "id": "s15-10",
    "section": "Reference",
    "subtopic": "15.5 Auth",
    "title": "Authentication State Cheatsheet",
    "level": "basic",
    "why": "A fast, single-page reference syntax guide for authentication state cheatsheet in production Playwright test automation projects.",
    "summary": "A fast reference syntax guide for authentication state cheatsheet.",
    "detail": {
      "why": "A fast, single-page reference syntax guide for authentication state cheatsheet in production Playwright test automation projects.",
      "how": "Keep this cheatsheet bookmarked for fast lookup when authoring automation scripts or debugging framework syntax.",
      "when": "Use when writing, refactoring, or reviewing Playwright automation code."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.context().storageState({ path: 'auth.json' });\nconst context = await browser.newContext({ storageState: 'auth.json' });"
    }
  },
  {
    "id": "s15-11",
    "section": "Reference",
    "subtopic": "15.6 CI",
    "title": "Docker & CI Environment Variables",
    "level": "basic",
    "why": "A fast, single-page reference syntax guide for docker & ci environment variables in production Playwright test automation projects.",
    "summary": "A fast reference syntax guide for docker & ci environment variables.",
    "detail": {
      "why": "A fast, single-page reference syntax guide for docker & ci environment variables in production Playwright test automation projects.",
      "how": "Keep this cheatsheet bookmarked for fast lookup when authoring automation scripts or debugging framework syntax.",
      "when": "Use when writing, refactoring, or reviewing Playwright automation code."
    },
    "snippet": {
      "lang": "ts",
      "code": "CI=true\nPLAYWRIGHT_HTML_REPORT=my-report\nPLAYWRIGHT_JSON_OUTPUT_NAME=results.json\nDEBUG=pw:api"
    }
  },
  {
    "id": "s15-12",
    "section": "Reference",
    "subtopic": "15.6 A11y",
    "title": "Accessibility Testing (Axe)",
    "level": "basic",
    "why": "A fast, single-page reference syntax guide for accessibility testing (axe) in production Playwright test automation projects.",
    "summary": "A fast reference syntax guide for accessibility testing (axe).",
    "detail": {
      "why": "A fast, single-page reference syntax guide for accessibility testing (axe) in production Playwright test automation projects.",
      "how": "Keep this cheatsheet bookmarked for fast lookup when authoring automation scripts or debugging framework syntax.",
      "when": "Use when writing, refactoring, or reviewing Playwright automation code."
    },
    "snippet": {
      "lang": "ts",
      "code": "import AxeBuilder from '@axe-core/playwright';\nconst results = await new AxeBuilder({ page }).analyze();\nexpect(results.violations).toEqual([]);"
    }
  },
  {
    "id": "s15-13",
    "section": "Reference",
    "subtopic": "15.7 Clock",
    "title": "Clock & Time Manipulation",
    "level": "basic",
    "why": "A fast, single-page reference syntax guide for clock & time manipulation in production Playwright test automation projects.",
    "summary": "A fast reference syntax guide for clock & time manipulation.",
    "detail": {
      "why": "A fast, single-page reference syntax guide for clock & time manipulation in production Playwright test automation projects.",
      "how": "Keep this cheatsheet bookmarked for fast lookup when authoring automation scripts or debugging framework syntax.",
      "when": "Use when writing, refactoring, or reviewing Playwright automation code."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.clock.install({ time: new Date('2024-01-01') });\nawait page.clock.fastForward('01:00:00');"
    }
  },
  {
    "id": "s15-14",
    "section": "Reference",
    "subtopic": "15.7 Frames",
    "title": "Frame & iFrame Interception",
    "level": "basic",
    "why": "A fast, single-page reference syntax guide for frame & iframe interception in production Playwright test automation projects.",
    "summary": "A fast reference syntax guide for frame & iframe interception.",
    "detail": {
      "why": "A fast, single-page reference syntax guide for frame & iframe interception in production Playwright test automation projects.",
      "how": "Keep this cheatsheet bookmarked for fast lookup when authoring automation scripts or debugging framework syntax.",
      "when": "Use when writing, refactoring, or reviewing Playwright automation code."
    },
    "snippet": {
      "lang": "ts",
      "code": "const frame = page.frameLocator('iframe#app');\nawait frame.getByRole('button').click();"
    }
  },
  {
    "id": "s15-15",
    "section": "Reference",
    "subtopic": "15.8 Actions",
    "title": "Keyboard & Mouse Actions",
    "level": "basic",
    "why": "A fast, single-page reference syntax guide for keyboard & mouse actions in production Playwright test automation projects.",
    "summary": "A fast reference syntax guide for keyboard & mouse actions.",
    "detail": {
      "why": "A fast, single-page reference syntax guide for keyboard & mouse actions in production Playwright test automation projects.",
      "how": "Keep this cheatsheet bookmarked for fast lookup when authoring automation scripts or debugging framework syntax.",
      "when": "Use when writing, refactoring, or reviewing Playwright automation code."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.keyboard.press('Control+KeyA');\nawait page.mouse.move(100, 200);\nawait page.mouse.down();"
    }
  },
  {
    "id": "s15-16",
    "section": "Reference",
    "subtopic": "15.8 Files",
    "title": "File Upload & Download Reference",
    "level": "basic",
    "why": "A fast, single-page reference syntax guide for file upload & download reference in production Playwright test automation projects.",
    "summary": "A fast reference syntax guide for file upload & download reference.",
    "detail": {
      "why": "A fast, single-page reference syntax guide for file upload & download reference in production Playwright test automation projects.",
      "how": "Keep this cheatsheet bookmarked for fast lookup when authoring automation scripts or debugging framework syntax.",
      "when": "Use when writing, refactoring, or reviewing Playwright automation code."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.getByLabel('Upload').setInputFiles('file.png');\nconst [download] = await Promise.all([page.waitForEvent('download'), click()]);"
    }
  },
  {
    "id": "s15-17",
    "section": "Reference",
    "subtopic": "15.9 Soft Assertions",
    "title": "Soft Assertions Reference",
    "level": "basic",
    "why": "A fast, single-page reference syntax guide for soft assertions reference in production Playwright test automation projects.",
    "summary": "A fast reference syntax guide for soft assertions reference.",
    "detail": {
      "why": "A fast, single-page reference syntax guide for soft assertions reference in production Playwright test automation projects.",
      "how": "Keep this cheatsheet bookmarked for fast lookup when authoring automation scripts or debugging framework syntax.",
      "when": "Use when writing, refactoring, or reviewing Playwright automation code."
    },
    "snippet": {
      "lang": "ts",
      "code": "await expect.soft(locator).toBeVisible();\nexpect(test.info().errors.length).toBe(0);"
    }
  },
  {
    "id": "s15-18",
    "section": "Reference",
    "subtopic": "15.9 Matchers",
    "title": "Custom Matchers Reference",
    "level": "basic",
    "why": "A fast, single-page reference syntax guide for custom matchers reference in production Playwright test automation projects.",
    "summary": "A fast reference syntax guide for custom matchers reference.",
    "detail": {
      "why": "A fast, single-page reference syntax guide for custom matchers reference in production Playwright test automation projects.",
      "how": "Keep this cheatsheet bookmarked for fast lookup when authoring automation scripts or debugging framework syntax.",
      "when": "Use when writing, refactoring, or reviewing Playwright automation code."
    },
    "snippet": {
      "lang": "ts",
      "code": "expect.extend({\n  async toBeWithinRange(received, floor, ceiling) {\n    const pass = received >= floor && received <= ceiling;\n    return { pass, message: () => 'Custom matcher failed' };\n  }\n});"
    }
  },
  {
    "id": "s15-19",
    "section": "Reference",
    "subtopic": "15.10 CT",
    "title": "Component Testing (Playwright CT)",
    "level": "basic",
    "why": "A fast, single-page reference syntax guide for component testing (playwright ct) in production Playwright test automation projects.",
    "summary": "A fast reference syntax guide for component testing (playwright ct).",
    "detail": {
      "why": "A fast, single-page reference syntax guide for component testing (playwright ct) in production Playwright test automation projects.",
      "how": "Keep this cheatsheet bookmarked for fast lookup when authoring automation scripts or debugging framework syntax.",
      "when": "Use when writing, refactoring, or reviewing Playwright automation code."
    },
    "snippet": {
      "lang": "ts",
      "code": "import { test, expect } from '@playwright/experimental-ct-react';\ntest('render component', async ({ mount }) => {\n  const component = await mount(<Button label=\"Submit\" />);\n});"
    }
  },
  {
    "id": "s15-20",
    "section": "Reference",
    "subtopic": "15.10 Debugging",
    "title": "Debugging Flags & Tracing Reference",
    "level": "basic",
    "why": "A fast, single-page reference syntax guide for debugging flags & tracing reference in production Playwright test automation projects.",
    "summary": "A fast reference syntax guide for debugging flags & tracing reference.",
    "detail": {
      "why": "A fast, single-page reference syntax guide for debugging flags & tracing reference in production Playwright test automation projects.",
      "how": "Keep this cheatsheet bookmarked for fast lookup when authoring automation scripts or debugging framework syntax.",
      "when": "Use when writing, refactoring, or reviewing Playwright automation code."
    },
    "snippet": {
      "lang": "ts",
      "code": "PWDEBUG=1 npx playwright test\nDEBUG=pw:api npx playwright test"
    }
  }
];

if (typeof window !== 'undefined') {
  window.TOPICS = TOPICS;
}

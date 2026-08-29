window.SECTION = [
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
  }
];

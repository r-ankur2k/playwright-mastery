window.SECTION = [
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
  }
];

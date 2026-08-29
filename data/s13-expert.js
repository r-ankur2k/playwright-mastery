window.SECTION = [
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
  }
];

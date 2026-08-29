window.SECTION = [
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
  }
];

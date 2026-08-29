window.SECTION = [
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

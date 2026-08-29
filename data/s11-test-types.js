window.SECTION = [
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
  }
];

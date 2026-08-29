window.SECTION = [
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
  }
];

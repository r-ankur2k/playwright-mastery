window.SECTION = [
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
  }
];

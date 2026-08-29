window.SECTION = [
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
  }
];

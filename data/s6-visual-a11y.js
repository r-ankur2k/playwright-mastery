window.SECTION = [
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
  }
];

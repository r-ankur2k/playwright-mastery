window.SECTION = [
  {
    "id": "s2-1",
    "section": "Interactions",
    "subtopic": "2.1 Mouse & Keyboard",
    "title": "Click Variations",
    "level": "basic",
    "why": "Choose the right click for the right situation — vanilla, double, right, programmatic, force.",
    "summary": "Choose the right click for the right situation — vanilla, double, right, programmatic, force.",
    "detail": {
      "why": "Choose the right click for the right situation — vanilla, double, right, programmatic, force.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.getByRole('button').click();\nawait page.locator('img').dblclick();\nawait page.locator('img').click({ button: 'right' });\nawait page.locator('div').click({ position: { x: 10, y: 20 } });\nawait page.locator('div').click({ force: true }); // skip actionability"
    }
  },
  {
    "id": "s2-2",
    "section": "Interactions",
    "subtopic": "2.1 Mouse & Keyboard",
    "title": "Hover & Focus",
    "level": "basic",
    "why": "Hovering reveals tooltips, dropdowns, and menu structures common in modern UIs.",
    "summary": "Hovering reveals tooltips, dropdowns, and menu structures common in modern UIs.",
    "detail": {
      "why": "Hovering reveals tooltips, dropdowns, and menu structures common in modern UIs.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.getByRole('button', { name: 'Menu' }).hover();\nawait page.locator('input').focus();\nawait page.locator('input').blur();"
    }
  },
  {
    "id": "s2-3",
    "section": "Interactions",
    "subtopic": "2.1 Mouse & Keyboard",
    "title": "Drag & Drop",
    "level": "basic",
    "why": "HTML5 drag-and-drop can be tricky; Playwright offers both semantic and manual drag methods.",
    "summary": "HTML5 drag-and-drop can be tricky; Playwright offers both semantic and manual drag methods.",
    "detail": {
      "why": "HTML5 drag-and-drop can be tricky; Playwright offers both semantic and manual drag methods.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Semantic\nawait source.dragTo(target);\n// Manual low-level\nawait source.hover();\nawait page.mouse.down();\nawait target.hover();\nawait page.mouse.up();"
    }
  },
  {
    "id": "s2-4",
    "section": "Interactions",
    "subtopic": "2.1 Mouse & Keyboard",
    "title": "Keyboard Input",
    "level": "basic",
    "why": "Compose realistic typing patterns and shortcut key combinations.",
    "summary": "Compose realistic typing patterns and shortcut key combinations.",
    "detail": {
      "why": "Compose realistic typing patterns and shortcut key combinations.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.keyboard.type('Hello, World!');\nawait page.keyboard.press('Enter');\nawait page.keyboard.press('Control+A');\nawait page.keyboard.press('Control+Shift+P');\nawait page.keyboard.insertText('pasted text');"
    }
  },
  {
    "id": "s2-5",
    "section": "Interactions",
    "subtopic": "2.1 Mouse & Keyboard",
    "title": "Holding & Releasing Keys",
    "level": "inter",
    "why": "Useful for multi-key shortcuts in canvas-based apps and IDEs.",
    "summary": "Useful for multi-key shortcuts in canvas-based apps and IDEs.",
    "detail": {
      "why": "Useful for multi-key shortcuts in canvas-based apps and IDEs.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.keyboard.down('Shift');\nfor (let i=0;i<5;i++) await page.keyboard.press('ArrowDown');\nawait page.keyboard.up('Shift');"
    }
  },
  {
    "id": "s2-6",
    "section": "Interactions",
    "subtopic": "2.2 Form Controls",
    "title": "Text Inputs & Textareas",
    "level": "basic",
    "why": "Forms are the entry point of almost every app — mastering them is non-negotiable.",
    "summary": "Forms are the entry point of almost every app — mastering them is non-negotiable.",
    "detail": {
      "why": "Forms are the entry point of almost every app — mastering them is non-negotiable.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.getByLabel('Email').fill('a@b.c');\nawait page.getByLabel('Bio').fill('Long text here…');"
    }
  },
  {
    "id": "s2-7",
    "section": "Interactions",
    "subtopic": "2.2 Form Controls",
    "title": "Checkboxes & Radio Buttons",
    "level": "basic",
    "why": "Boolean and exclusive selections are everywhere — tests must set and assert state correctly.",
    "summary": "Boolean and exclusive selections are everywhere — tests must set and assert state correctly.",
    "detail": {
      "why": "Boolean and exclusive selections are everywhere — tests must set and assert state correctly.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.getByLabel('I agree').check();\nawait page.getByLabel('Visa').check();\nawait expect(page.getByLabel('I agree')).toBeChecked();"
    }
  },
  {
    "id": "s2-8",
    "section": "Interactions",
    "subtopic": "2.2 Form Controls",
    "title": "Select Dropdowns",
    "level": "basic",
    "why": "Both native and custom selects must be exercised; Playwright handles both.",
    "summary": "Both native and custom selects must be exercised; Playwright handles both.",
    "detail": {
      "why": "Both native and custom selects must be exercised; Playwright handles both.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.getByLabel('Country').selectOption('IN');\nawait page.getByLabel('Country').selectOption({ label: 'India' });\nawait page.getByLabel('Country').selectOption({ index: 2 });"
    }
  },
  {
    "id": "s2-9",
    "section": "Interactions",
    "subtopic": "2.2 Form Controls",
    "title": "Multi-Select",
    "level": "basic",
    "why": "Multi-selects return arrays — test both add and remove flows.",
    "summary": "Multi-selects return arrays — test both add and remove flows.",
    "detail": {
      "why": "Multi-selects return arrays — test both add and remove flows.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.getByLabel('Tags').selectOption(['js','ts','py']);"
    }
  },
  {
    "id": "s2-10",
    "section": "Interactions",
    "subtopic": "2.2 Form Controls",
    "title": "File Upload (input)",
    "level": "basic",
    "why": "Uploads are critical for profile, KYC, and report features.",
    "summary": "Uploads are critical for profile, KYC, and report features.",
    "detail": {
      "why": "Uploads are critical for profile, KYC, and report features.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.getByLabel('Avatar').setInputFiles('photo.png');\nawait page.getByLabel('Avatar').setInputFiles([\n  { name: 'a.png', mimeType: 'image/png', buffer: Buffer.from('…') },\n]);"
    }
  },
  {
    "id": "s2-11",
    "section": "Interactions",
    "subtopic": "2.2 Form Controls",
    "title": "Date / Time Pickers",
    "level": "inter",
    "why": "Custom pickers require careful typing; native ones work via fill.",
    "summary": "Custom pickers require careful typing; native ones work via fill.",
    "detail": {
      "why": "Custom pickers require careful typing; native ones work via fill.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.getByLabel('DOB').fill('1990-01-15');\nawait page.locator('input[type=date]').fill('2026-08-29');\n// Custom picker: click cells\nawait page.getByRole('button', { name: '29', exact: true }).click();"
    }
  },
  {
    "id": "s2-12",
    "section": "Interactions",
    "subtopic": "2.2 Form Controls",
    "title": "Color Picker, Range, Hidden Inputs",
    "level": "inter",
    "why": "Specialized inputs need direct value setting.",
    "summary": "Specialized inputs need direct value setting.",
    "detail": {
      "why": "Specialized inputs need direct value setting.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.locator('input[type=color]').fill('#3366ff');\nawait page.locator('input[type=range]').fill('42');\nawait page.locator('input[type=hidden]').inputValue();"
    }
  },
  {
    "id": "s2-13",
    "section": "Interactions",
    "subtopic": "2.3 Advanced Inputs",
    "title": "Rich Text Editors (contenteditable)",
    "level": "inter",
    "why": "Editors like TipTap, Slate, and Quill need text-replacement techniques.",
    "summary": "Editors like TipTap, Slate, and Quill need text-replacement techniques.",
    "detail": {
      "why": "Editors like TipTap, Slate, and Quill need text-replacement techniques.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "await editor.click();\nawait page.keyboard.press('Control+A');\nawait page.keyboard.type('New content');\n// Slate / ProseMirror\nawait editor.evaluate(el => el.innerHTML = '<p>Reset</p>');"
    }
  },
  {
    "id": "s2-14",
    "section": "Interactions",
    "subtopic": "2.3 Advanced Inputs",
    "title": "Shadow DOM",
    "level": "inter",
    "why": "Web components hide markup in shadow roots; Playwright pierces them by default with CSS.",
    "summary": "Web components hide markup in shadow roots; Playwright pierces them by default with CSS.",
    "detail": {
      "why": "Web components hide markup in shadow roots; Playwright pierces them by default with CSS.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "// Piercing by default\nawait page.locator('my-component >> button').click();\n// Explicit\nconst handle = await page.locator('my-component').elementHandle();\nconst inner  = await handle.evaluateHandle(el => el.shadowRoot.querySelector('input'));"
    }
  },
  {
    "id": "s2-15",
    "section": "Interactions",
    "subtopic": "2.3 Advanced Inputs",
    "title": "iframes",
    "level": "inter",
    "why": "Payment gateways, video players, and 3rd-party widgets often live in iframes.",
    "summary": "Payment gateways, video players, and 3rd-party widgets often live in iframes.",
    "detail": {
      "why": "Payment gateways, video players, and 3rd-party widgets often live in iframes.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "const frame = page.frameLocator('#payment-iframe');\nawait frame.getByLabel('Card number').fill('4242 4242 4242 4242');\n// Multiple frames\nconst frames = page.frames();"
    }
  },
  {
    "id": "s2-16",
    "section": "Interactions",
    "subtopic": "2.3 Advanced Inputs",
    "title": "Clipboard & Paste",
    "level": "inter",
    "why": "Modern apps use the Clipboard API — grant permissions and trigger via the keyboard.",
    "summary": "Modern apps use the Clipboard API — grant permissions and trigger via the keyboard.",
    "detail": {
      "why": "Modern apps use the Clipboard API — grant permissions and trigger via the keyboard.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "await context.grantPermissions(['clipboard-read','clipboard-write']);\nawait page.evaluate(() => navigator.clipboard.writeText('hello'));\nawait page.keyboard.press('Control+V');"
    }
  },
  {
    "id": "s2-17",
    "section": "Interactions",
    "subtopic": "2.3 Advanced Inputs",
    "title": "Geolocation",
    "level": "inter",
    "why": "Map, delivery, and travel apps depend on geo-aware tests.",
    "summary": "Map, delivery, and travel apps depend on geo-aware tests.",
    "detail": {
      "why": "Map, delivery, and travel apps depend on geo-aware tests.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "await context.grantPermissions(['geolocation']);\nawait context.setGeolocation({ latitude: 12.97, longitude: 77.59 });\nawait page.goto('/stores');\nawait context.setGeolocation(null);"
    }
  },
  {
    "id": "s2-18",
    "section": "Interactions",
    "subtopic": "2.3 Advanced Inputs",
    "title": "Permissions, Locale & Timezone",
    "level": "inter",
    "why": "Realistic context setup is the difference between CI-green and production-broken.",
    "summary": "Realistic context setup is the difference between CI-green and production-broken.",
    "detail": {
      "why": "Realistic context setup is the difference between CI-green and production-broken.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "await context.grantPermissions(['camera','microphone','notifications']);\nawait context = await browser.newContext({\n  locale: 'fr-FR', timezoneId: 'Europe/Paris', colorScheme: 'dark',\n});"
    }
  },
  {
    "id": "s2-19",
    "section": "Interactions",
    "subtopic": "2.1 Mouse & Keyboard",
    "title": "Mouse Wheel & Scroll",
    "level": "inter",
    "why": "page.evaluate(() => window.scrollBy(...)) does not fire wheel events. mouse.wheel() dispatches the real event.",
    "detail": {
      "why": "page.evaluate(() => window.scrollBy(...)) does not fire wheel events. mouse.wheel() dispatches the real event.",
      "how": "page.mouse.wheel(0, deltaY) for window-level scrolls; locator.hover() then mouse.wheel for element-level.",
      "when": "For feeds, long lists, and any element that lazy-loads on scroll."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.getByTestId(\"feed\").hover();\nawait page.mouse.wheel(0, 1000);\nawait expect(page.getByTestId(\"post-100\")).toBeVisible();"
    },
    "summary": "page.evaluate(() => window.scrollBy(...)) does not fire wheel events. mouse.wheel() dispatches the real event."
  },
  {
    "id": "s2-20",
    "section": "Interactions",
    "subtopic": "2.1 Mouse & Keyboard",
    "title": "Touch & Long Press",
    "level": "inter",
    "why": "Mobile web apps branch on touch vs mouse events. A mouse click may not trigger the right code path in a touch-emulated context.",
    "detail": {
      "why": "Mobile web apps branch on touch vs mouse events. A mouse click may not trigger the right code path in a touch-emulated context.",
      "how": "page.touchscreen.tap(x, y) for simple taps. For long press, use page.touchscreen.tap with a delay.",
      "when": "On mobile-emulated contexts or web apps with touch-specific code paths."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.touchscreen.tap(120, 240);\nawait page.touchscreen.tap(120, 240, { delay: 800 });"
    },
    "summary": "Mobile web apps branch on touch vs mouse events. A mouse click may not trigger the right code path in a touch-emulated context."
  },
  {
    "id": "s2-21",
    "section": "Interactions",
    "subtopic": "2.2 Form Controls",
    "title": "Form Submission Patterns",
    "level": "inter",
    "why": "Button click and Enter key can fire different events. Choosing the right trigger matches the user behavior under test.",
    "detail": {
      "why": "Button click and Enter key can fire different events. Choosing the right trigger matches the user behavior under test.",
      "how": "Click the submit button for the most realistic trigger. Use keyboard Enter for single-field submits.",
      "when": "For testing validation, form errors, and the Enter-key submit behavior."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.getByRole(\"button\", { name: \"Save\" }).click();\nawait page.getByLabel(\"Email\").press(\"Enter\");\nawait page.locator(\"form\").evaluate(f => f.requestSubmit());"
    },
    "summary": "Button click and Enter key can fire different events. Choosing the right trigger matches the user behavior under test."
  },
  {
    "id": "s2-22",
    "section": "Interactions",
    "subtopic": "2.3 Advanced Inputs",
    "title": "Native Dialogs & BeforeUnload",
    "level": "adv",
    "why": "Unhandled dialogs hang the test forever. A beforeunload dialog must be dismissed to prevent navigation cancellation.",
    "detail": {
      "why": "Unhandled dialogs hang the test forever. A beforeunload dialog must be dismissed to prevent navigation cancellation.",
      "how": "page.on(dialog, d => d.accept() or d.dismiss()). For beforeunload, register a one-time handler.",
      "when": "When the page calls window.alert, confirm, or when navigating away with unsaved changes."
    },
    "snippet": {
      "lang": "ts",
      "code": "page.on(\"dialog\", d => d.accept());\nawait page.getByRole(\"button\", { name: \"Delete\" }).click();\n\npage.once(\"dialog\", d => d.dismiss());\nawait page.getByRole(\"link\", { name: \"Home\" }).click();"
    },
    "summary": "Unhandled dialogs hang the test forever. A beforeunload dialog must be dismissed to prevent navigation cancellation."
  },
  {
    "id": "s2-23",
    "section": "Interactions",
    "subtopic": "2.2 Form Controls",
    "title": "File Download Verification",
    "level": "inter",
    "why": "Downloads are asynchronous — the file may be deleted by the time you look for it. The download event carries the path.",
    "detail": {
      "why": "Downloads are asynchronous — the file may be deleted by the time you look for it. The download event carries the path.",
      "how": "Race page.waitForEvent(download) with the triggering action. Use download.path() to read the file.",
      "when": "For any export, report, or attachment triggered by clicking a link or button."
    },
    "snippet": {
      "lang": "ts",
      "code": "const [download] = await Promise.all([\n  page.waitForEvent(\"download\"),\n  page.getByRole(\"link\", { name: \"Export CSV\" }).click(),\n]);\nconst path = await download.path();"
    },
    "summary": "Downloads are asynchronous — the file may be deleted by the time you look for it. The download event carries the path."
  },
  {
    "id": "s2-19",
    "section": "Interactions",
    "subtopic": "2.4 Touch & Drag",
    "title": "Simulating Drag and Drop",
    "level": "inter",
    "why": "Native drag and drop events rely on specific HTML5 drag events that standard click-and-move mouse triggers often miss.",
    "detail": {
      "why": "Native drag and drop events rely on specific HTML5 drag events that standard click-and-move mouse triggers often miss.",
      "how": "Use await sourceLocator.dragTo(targetLocator) or explicit mouse.down() and mouse.move() coordinate calculations.",
      "when": "Use when testing Kanban boards (Jira, Trello), file upload drop zones, or reorderable lists."
    },
    "snippet": {
      "lang": "ts",
      "code": "const source = page.getByTestId('item-1');\nconst target = page.getByTestId('column-done');\nawait source.dragTo(target);"
    }
  },
  {
    "id": "s2-20",
    "section": "Interactions",
    "subtopic": "2.4 Touch & Drag",
    "title": "Uploading Multiple Files",
    "level": "inter",
    "why": "Testing multi-file upload inputs requires passing array file paths cleanly without opening native OS file picker dialogs.",
    "detail": {
      "why": "Testing multi-file upload inputs requires passing array file paths cleanly without opening native OS file picker dialogs.",
      "how": "Call locator.setInputFiles(['file1.pdf', 'file2.jpg']) directly on the input element.",
      "when": "Crucial for document management systems, media gallery uploaders, and bulk data import forms."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.getByLabel('Upload documents').setInputFiles([\n  'path/to/doc1.pdf',\n  'path/to/doc2.pdf'\n]);"
    }
  },
  {
    "id": "s2-21",
    "section": "Interactions",
    "subtopic": "2.4 Touch & Drag",
    "title": "Handling Clipboard Operations",
    "level": "adv",
    "why": "Browser permissions normally block reading and writing to the system clipboard during automated testing.",
    "detail": {
      "why": "Browser permissions normally block reading and writing to the system clipboard during automated testing.",
      "how": "Grant 'clipboard-read' and 'clipboard-write' permissions via context.grantPermissions() before triggering copy/paste actions.",
      "when": "Essential for testing copy-to-clipboard buttons, code snippet copy actions, and rich text paste functionality."
    },
    "snippet": {
      "lang": "ts",
      "code": "await context.grantPermissions(['clipboard-read', 'clipboard-write']);\nawait page.getByRole('button', { name: 'Copy Code' }).click();\nconst text = await page.evaluate(() => navigator.clipboard.readText());"
    }
  }
];

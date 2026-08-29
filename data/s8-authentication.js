window.SECTION = [
  {
    "id": "s8-1",
    "section": "Authentication",
    "subtopic": "8.1 State & Cookies",
    "title": "storageState — Auth Setup",
    "level": "inter",
    "why": "Authenticate once, reuse everywhere — saves minutes per test.",
    "summary": "Authenticate once, reuse everywhere — saves minutes per test.",
    "detail": {
      "why": "Authenticate once, reuse everywhere — saves minutes per test.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "// auth.setup.ts\ntest('auth', async ({ page }) => {\n  await page.goto('/login');\n  await page.getByLabel('Email').fill(process.env.USER!);\n  await page.getByLabel('Password').fill(process.env.PASS!);\n  await page.getByRole('button', { name: 'Sign in' }).click();\n  await page.context().storageState({ path: '.auth/user.json' });\n});"
    }
  },
  {
    "id": "s8-2",
    "section": "Authentication",
    "subtopic": "8.1 State & Cookies",
    "title": "Multiple User Roles",
    "level": "inter",
    "why": "Test admin, editor, and viewer flows with separate storage states.",
    "summary": "Test admin, editor, and viewer flows with separate storage states.",
    "detail": {
      "why": "Test admin, editor, and viewer flows with separate storage states.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "projects: [\n  { name: 'admin',  use: { storageState: '.auth/admin.json' } },\n  { name: 'editor', use: { storageState: '.auth/editor.json' } },\n  { name: 'viewer', use: { storageState: '.auth/viewer.json' } },\n]"
    }
  },
  {
    "id": "s8-3",
    "section": "Authentication",
    "subtopic": "8.1 State & Cookies",
    "title": "OAuth / SSO / MFA",
    "level": "adv",
    "why": "Mock the identity provider instead of going through real OAuth.",
    "summary": "Mock the identity provider instead of going through real OAuth.",
    "detail": {
      "why": "Mock the identity provider instead of going through real OAuth.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.route('**/oauth/token', route =>\n  route.fulfill({ json: { access_token: 'fake', id_token: 'fake' } })\n);"
    }
  },
  {
    "id": "s8-4",
    "section": "Authentication",
    "subtopic": "8.1 State & Cookies",
    "title": "Session Expiry & Refresh",
    "level": "adv",
    "why": "Test token refresh, expiry, and re-auth flows deliberately.",
    "summary": "Test token refresh, expiry, and re-auth flows deliberately.",
    "detail": {
      "why": "Test token refresh, expiry, and re-auth flows deliberately.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "await context.addCookies([{ name: 'jwt', value: expiredToken, … }]);\nawait page.goto('/dashboard');\nawait expect(page.getByText(/session expired/i)).toBeVisible();"
    }
  },
  {
    "id": "s8-5",
    "section": "Authentication",
    "subtopic": "8.1 State & Cookies",
    "title": "Cookie Manipulation",
    "level": "inter",
    "why": "Setting cookies directly is faster than going through the UI and lets you craft exact edge case states.",
    "detail": {
      "why": "Setting cookies directly is faster than going through the UI and lets you craft exact edge case states.",
      "how": "context.addCookies([{ name, value, domain, path, expires }]).",
      "when": "For testing expired tokens, partial sessions, or custom cookie-based auth."
    },
    "snippet": {
      "lang": "ts",
      "code": "await context.addCookies([{\n  name: \"session\", value: \"expired-token\",\n  domain: \"myapp.dev\", path: \"/\",\n  expires: Math.floor(Date.now() / 1000) - 3600,\n}]);"
    },
    "summary": "Setting cookies directly is faster than going through the UI and lets you craft exact edge case states."
  },
  {
    "id": "s8-6",
    "section": "Authentication",
    "subtopic": "8.1 State & Cookies",
    "title": "Token Refresh Flows",
    "level": "adv",
    "why": "Silent token refresh failures lock users out. Tests should cover the refresh cycle end-to-end.",
    "detail": {
      "why": "Silent token refresh failures lock users out. Tests should cover the refresh cycle end-to-end.",
      "how": "Set an expired access token + valid refresh token; navigate; assert the new token is used.",
      "when": "For apps using short-lived access tokens with refresh tokens."
    },
    "snippet": {
      "lang": "ts",
      "code": "await context.addCookies([\n  { name: \"access_token\", value: \"expired\" },\n  { name: \"refresh_token\", value: \"valid-refresh\" },\n]);\nawait page.goto(\"/dashboard\");\nawait expect(page).not.toHaveURL(/login/);"
    },
    "summary": "Silent token refresh failures lock users out. Tests should cover the refresh cycle end-to-end."
  },
  {
    "id": "s8-7",
    "section": "Authentication",
    "subtopic": "8.1 State & Cookies",
    "title": "Bypass Login with Signed Tokens",
    "level": "adv",
    "why": "A pre-signed token is faster than any UI login and works even if the login UI changes.",
    "detail": {
      "why": "A pre-signed token is faster than any UI login and works even if the login UI changes.",
      "how": "Generate a JWT with the same secret the app uses; set it as a cookie or localStorage.",
      "when": "For fast test setup in suites that need authenticated state on every test."
    },
    "snippet": {
      "lang": "ts",
      "code": "const token = jwt.sign({ userId: 1, role: \"admin\" }, process.env.JWT_SECRET);\nawait context.addCookies([{ name: \"jwt\", value: token, domain: \"myapp.dev\", path: \"/\" }]);"
    },
    "summary": "A pre-signed token is faster than any UI login and works even if the login UI changes."
  },
  {
    "id": "s8-8",
    "section": "Authentication",
    "subtopic": "8.1 State & Cookies",
    "title": "Concurrent Session Testing",
    "level": "adv",
    "why": "Concurrent session limits are a security feature. Testing them verifies they work correctly.",
    "detail": {
      "why": "Concurrent session limits are a security feature. Testing them verifies they work correctly.",
      "how": "Create two contexts with the same user; navigate both; assert the expected behavior.",
      "when": "For apps that track concurrent sessions and force logout on second login."
    },
    "snippet": {
      "lang": "ts",
      "code": "const ctx1 = await browser.newContext();\nconst ctx2 = await browser.newContext();\nconst page1 = await ctx1.newPage();\nconst page2 = await ctx2.newPage();"
    },
    "summary": "Concurrent session limits are a security feature. Testing them verifies they work correctly."
  },
  {
    "id": "s8-9",
    "section": "Authentication",
    "subtopic": "8.1 State & Cookies",
    "title": "Password Reset Flow",
    "level": "inter",
    "why": "A broken password reset locks users out permanently. This is a critical path that needs E2E coverage.",
    "detail": {
      "why": "A broken password reset locks users out permanently. This is a critical path that needs E2E coverage.",
      "how": "Use Mailosaur/MailSlurp to intercept the reset email and extract the link.",
      "when": "For testing the full reset flow with real or mocked email delivery."
    },
    "snippet": {
      "lang": "ts",
      "code": "const email = await mailslurp.waitForLatestEmail(inbox.id);\nconst link = email.body.match(/https:\\/\\/[^\"\\s]+/)[0];\nawait page.goto(link);"
    },
    "summary": "A broken password reset locks users out permanently. This is a critical path that needs E2E coverage."
  },
  {
    "id": "s8-10",
    "section": "Authentication",
    "subtopic": "8.1 State & Cookies",
    "title": "Magic Link Authentication",
    "level": "adv",
    "why": "Magic links are passwordless and phishing-resistant. The test must verify the link is consumed exactly once.",
    "detail": {
      "why": "Magic links are passwordless and phishing-resistant. The test must verify the link is consumed exactly once.",
      "how": "Extract the magic link from a test email inbox; navigate to it; assert the session is created.",
      "when": "For apps that use magic link login instead of passwords."
    },
    "snippet": {
      "lang": "ts",
      "code": "const email = await mailslurp.waitForLatestEmail(inbox.id);\nawait page.goto(email.body.match(/https:\\/\\/[^\"\\s]+/)[0]);\nawait expect(page).toHaveURL(/dashboard/);"
    },
    "summary": "Magic links are passwordless and phishing-resistant. The test must verify the link is consumed exactly once."
  },
  {
    "id": "s8-11",
    "section": "Authentication",
    "subtopic": "8.1 State & Cookies",
    "title": "Login Rate Limiting",
    "level": "adv",
    "why": "A missing or bypassable rate limit is a critical security vulnerability. E2E testing complements penetration testing here.",
    "detail": {
      "why": "A missing or bypassable rate limit is a critical security vulnerability. E2E testing complements penetration testing here.",
      "how": "Attempt multiple logins rapidly; assert the response or UI indicates rate limiting.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "for (let i = 0; i < 10; i++) {\n  await page.getByLabel(\"Password\").fill(\"wrong\");\n  await page.getByRole(\"button\", { name: \"Sign in\" }).click();\n}\nawait expect(page.getByText(/too many attempts/i)).toBeVisible();"
    },
    "summary": "A missing or bypassable rate limit is a critical security vulnerability. E2E testing complements penetration testing here."
  },
  {
    "id": "s8-12",
    "section": "Authentication",
    "subtopic": "8.1 State & Cookies",
    "title": "Session Storage vs Cookie Storage",
    "level": "inter",
    "why": "sessionStorage is tab-scoped and cleared on tab close. Testing with cookies alone misses this storage mechanism.",
    "detail": {
      "why": "sessionStorage is tab-scoped and cleared on tab close. Testing with cookies alone misses this storage mechanism.",
      "how": "page.evaluate(() => sessionStorage.setItem(token, value)) sets session storage.",
      "when": "For SPAs that store auth state in sessionStorage instead of cookies."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.evaluate(() => {\n  sessionStorage.setItem(\"auth_token\", \"eyJhbGciOiJIUzI1NiJ9...\");\n});"
    },
    "summary": "sessionStorage is tab-scoped and cleared on tab close. Testing with cookies alone misses this storage mechanism."
  },
  {
    "id": "s8-13",
    "section": "Authentication",
    "subtopic": "8.1 State & Cookies",
    "title": "Remember Me & Persistent Sessions",
    "level": "inter",
    "why": "Persistent sessions are a common feature. A regression here could log users out unexpectedly.",
    "detail": {
      "why": "Persistent sessions are a common feature. A regression here could log users out unexpectedly.",
      "how": "Check the remember-me checkbox; save storageState; create a new context; navigate.",
      "when": "For testing persistent login and the 30-day session behavior."
    },
    "snippet": {
      "lang": "ts",
      "code": "await page.getByLabel(\"Remember me\").check();\nawait page.context().storageState({ path: \"persistent-auth.json\" });"
    },
    "summary": "Persistent sessions are a common feature. A regression here could log users out unexpectedly."
  },
  {
    "id": "s8-5",
    "section": "Authentication",
    "subtopic": "8.2 Auth Patterns",
    "title": "Multi-Role Session Reuse",
    "level": "adv",
    "why": "Logging in via UI before every single test creates massive overhead and slows down test execution.",
    "detail": {
      "why": "Logging in via UI before every single test creates massive overhead and slows down test execution.",
      "how": "Pre-generate auth state files for different roles (admin.json, user.json) during global setup, then consume them in projects.",
      "when": "Drastically speeds up test suites testing permission-based access control across multiple user roles."
    },
    "snippet": {
      "lang": "ts",
      "code": "// playwright.config.ts\nprojects: [\n  { name: 'admin-tests', use: { storageState: 'playwright/.auth/admin.json' } },\n  { name: 'user-tests', use: { storageState: 'playwright/.auth/user.json' } }\n];"
    }
  }
];

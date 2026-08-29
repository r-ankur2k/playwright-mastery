window.SECTION = [
  {
    "id": "s4-1",
    "section": "Architecture",
    "subtopic": "4.1 Page Object Model",
    "title": "Why POM",
    "level": "basic",
    "why": "POM isolates test logic from UI details, slashing maintenance when the UI changes.",
    "summary": "POM isolates test logic from UI details, slashing maintenance when the UI changes.",
    "detail": {
      "why": "POM isolates test logic from UI details, slashing maintenance when the UI changes.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "text",
      "code": "Tests speak in actions: loginPage.login(user)\nnot in selectors: page.locator('#email').fill(...)\n→ One change in the locator ripples to one file."
    }
  },
  {
    "id": "s4-2",
    "section": "Architecture",
    "subtopic": "4.1 Page Object Model",
    "title": "POM Class",
    "level": "basic",
    "why": "Encapsulate selectors + actions in a single class per page.",
    "summary": "Encapsulate selectors + actions in a single class per page.",
    "detail": {
      "why": "Encapsulate selectors + actions in a single class per page.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "export class LoginPage {\n  constructor(private page: Page) {}\n  email = () => this.page.getByLabel('Email');\n  pass  = () => this.page.getByLabel('Password');\n  async login(email: string, pass: string) {\n    await this.email().fill(email);\n    await this.pass().fill(pass);\n    await this.page.getByRole('button', { name: 'Sign in' }).click();\n  }\n}"
    }
  },
  {
    "id": "s4-3",
    "section": "Architecture",
    "subtopic": "4.1 Page Object Model",
    "title": "Component Objects",
    "level": "inter",
    "why": "Reusable UI parts (header, modal, table) become their own objects composed by page objects.",
    "summary": "Reusable UI parts (header, modal, table) become their own objects composed by page objects.",
    "detail": {
      "why": "Reusable UI parts (header, modal, table) become their own objects composed by page objects.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "export class Header {\n  constructor(private page: Page) {}\n  cart = () => this.page.getByTestId('cart-count');\n  async openMenu() { await this.page.getByRole('button', { name: 'Menu' }).click(); }\n}"
    }
  },
  {
    "id": "s4-4",
    "section": "Architecture",
    "subtopic": "4.1 Page Object Model",
    "title": "Page Manager Pattern",
    "level": "inter",
    "why": "One entry point gives tests all pages — no need to construct them inline.",
    "summary": "One entry point gives tests all pages — no need to construct them inline.",
    "detail": {
      "why": "One entry point gives tests all pages — no need to construct them inline.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "export class PageManager {\n  constructor(private page: Page) {}\n  onLogin() { return new LoginPage(this.page); }\n  onDashboard() { return new DashboardPage(this.page); }\n}"
    }
  },
  {
    "id": "s4-5",
    "section": "Architecture",
    "subtopic": "4.1 Page Object Model",
    "title": "App Actions Pattern",
    "level": "adv",
    "why": "For complex flows, expose domain actions (like 'createUser') that the test calls — minimal grammar, maximum reuse.",
    "summary": "For complex flows, expose domain actions (like 'createUser') that the test calls — minimal grammar, maximum reuse.",
    "detail": {
      "why": "For complex flows, expose domain actions (like 'createUser') that the test calls — minimal grammar, maximum reuse.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "test('user can checkout', async ({ pm }) => {\n  await pm.onLogin().login('admin', 'admin123');\n  await pm.onDashboard().addProductToCart('SKU-001');\n  await pm.onCart().checkoutWithCard('4242 4242 4242 4242');\n});"
    }
  },
  {
    "id": "s4-6",
    "section": "Architecture",
    "subtopic": "4.2 Project Patterns",
    "title": "Monorepo Layout",
    "level": "inter",
    "why": "Reusable test libraries live in a shared package; apps consume them.",
    "summary": "Reusable test libraries live in a shared package; apps consume them.",
    "detail": {
      "why": "Reusable test libraries live in a shared package; apps consume them.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "text",
      "code": "packages/\n├─ web-e2e/        # tests + POMs + fixtures\n└─ web-app/        # the app under test\nplaywright.config.ts at root"
    }
  },
  {
    "id": "s4-7",
    "section": "Architecture",
    "subtopic": "4.2 Project Patterns",
    "title": "Test Data Builders",
    "level": "inter",
    "why": "Builders keep test data readable and per-field customizable.",
    "summary": "Builders keep test data readable and per-field customizable.",
    "detail": {
      "why": "Builders keep test data readable and per-field customizable.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "const user = aUser().withEmail('a@b.c').withRole('admin').build();"
    }
  },
  {
    "id": "s4-8",
    "section": "Architecture",
    "subtopic": "4.2 Project Patterns",
    "title": "API + UI Hybrid",
    "level": "adv",
    "why": "Use the API to set up state, UI to verify the user-facing flow — speed + realism.",
    "summary": "Use the API to set up state, UI to verify the user-facing flow — speed + realism.",
    "detail": {
      "why": "Use the API to set up state, UI to verify the user-facing flow — speed + realism.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "test('shows order', async ({ page, request }) => {\n  const { token } = await (await request.post('/api/login', { data: creds })).json();\n  await page.goto('/orders');\n  await expect(page.getByTestId('order-list')).toBeVisible();\n});"
    }
  },
  {
    "id": "s4-9",
    "section": "Architecture",
    "subtopic": "4.2 Project Patterns",
    "title": "Database Seeding",
    "level": "adv",
    "why": "Stable, deterministic data is the foundation of reliable end-to-end tests.",
    "summary": "Stable, deterministic data is the foundation of reliable end-to-end tests.",
    "detail": {
      "why": "Stable, deterministic data is the foundation of reliable end-to-end tests.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "test.beforeEach(async ({ db }) => {\n  await db.reset();\n  await db.seed('users', [{ id: 1, email: 'a@b.c' }]);\n});"
    }
  },
  {
    "id": "s4-10",
    "section": "Architecture",
    "subtopic": "4.2 Project Patterns",
    "title": "Service Abstraction",
    "level": "adv",
    "why": "Hide 3rd-party systems (Stripe, Twilio) behind an interface; tests stub them.",
    "summary": "Hide 3rd-party systems (Stripe, Twilio) behind an interface; tests stub them.",
    "detail": {
      "why": "Hide 3rd-party systems (Stripe, Twilio) behind an interface; tests stub them.",
      "how": "Use the recommended Playwright API pattern, ensuring proper async/await handling and clean test fixture scoping in your test files.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "const stripe = new FakeStripe();\nstripe.on('charge', () => ({ id: 'ch_test', status: 'succeeded' }));\npage.context().route('**/api.stripe.com/**', route => route.fulfill({\n  status: 200, body: JSON.stringify(stripe.respond(route.request())),\n}));"
    }
  },
  {
    "id": "s4-11",
    "section": "Architecture",
    "subtopic": "4.1 Page Object Model",
    "title": "Page Object Lifecycle",
    "level": "inter",
    "why": "Leaks cause shared state between tests. Fixture cleanup is the only reliable teardown mechanism.",
    "detail": {
      "why": "Leaks cause shared state between tests. Fixture cleanup is the only reliable teardown mechanism.",
      "how": "Construct the POM in the fixture setup and tear down in the cleanup (after use()).",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "const test = base.extend({\n  login: async ({ page }, use) => {\n    const pom = new LoginPage(page);\n    await pom.login(\"a@b.c\", \"pw\");\n    await use(pom);\n    await pom.reset();\n  },\n});"
    },
    "summary": "Leaks cause shared state between tests. Fixture cleanup is the only reliable teardown mechanism."
  },
  {
    "id": "s4-12",
    "section": "Architecture",
    "subtopic": "4.2 Project Patterns",
    "title": "Locator Factories",
    "level": "inter",
    "why": "Duplicating nav locators across 10 POMs means 10 places to update when the nav changes.",
    "detail": {
      "why": "Duplicating nav locators across 10 POMs means 10 places to update when the nav changes.",
      "how": "A shared function that returns locators for common elements.",
      "when": "For shared layout elements used across many page objects."
    },
    "snippet": {
      "lang": "ts",
      "code": "export const nav = (page: Page) => ({\n  home: () => page.getByRole(\"link\", { name: \"Home\" }),\n  profile: () => page.getByRole(\"link\", { name: \"Profile\" }),\n});"
    },
    "summary": "Duplicating nav locators across 10 POMs means 10 places to update when the nav changes."
  },
  {
    "id": "s4-13",
    "section": "Architecture",
    "subtopic": "4.2 Project Patterns",
    "title": "Screenplay Pattern",
    "level": "adv",
    "why": "POM couples actions to locators; Screenplay decouples them — actors can be reused with any ability.",
    "detail": {
      "why": "POM couples actions to locators; Screenplay decouples them — actors can be reused with any ability.",
      "how": "Actor performs Tasks; Tasks use Abilities (browseTheWeb). Both are composable and share state cleanly.",
      "when": "For very large suites where POM shows limitations in shared flow reuse."
    },
    "snippet": {
      "lang": "ts",
      "code": "await actor.attemptsTo(\n  BrowseTheWeb.to(\"https://example.com\"),\n  Click.on(the(SaveButton)),\n);"
    },
    "summary": "POM couples actions to locators; Screenplay decouples them — actors can be reused with any ability."
  },
  {
    "id": "s4-14",
    "section": "Architecture",
    "subtopic": "4.1 Page Object Model",
    "title": "Locators vs Actions in POM",
    "level": "inter",
    "why": "Over-exposed locators defeat POM. Over-abstracted actions hide details. The mix matters.",
    "detail": {
      "why": "Over-exposed locators defeat POM. Over-abstracted actions hide details. The mix matters.",
      "how": "Locators for atomic interactions; methods for multi-step sequences.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "export class CheckoutPage {\n  submitBtn = () => this.page.getByRole(\"button\", { name: \"Pay\" });\n  async payWith(card: string) {\n    await this.cardInput().fill(card);\n    await this.submitBtn().click();\n  }\n}"
    },
    "summary": "Over-exposed locators defeat POM. Over-abstracted actions hide details. The mix matters."
  },
  {
    "id": "s4-15",
    "section": "Architecture",
    "subtopic": "4.2 Project Patterns",
    "title": "Snapshot Testing",
    "level": "inter",
    "why": "Writing assertions for every field in a large JSON payload is tedious. Snapshots capture the whole thing and detect any change.",
    "detail": {
      "why": "Writing assertions for every field in a large JSON payload is tedious. Snapshots capture the whole thing and detect any change.",
      "how": "expect(value).toMatchSnapshot() stores the output; --update-snapshots commits the new baseline.",
      "when": "For testing API response shapes, serialization, and component rendering."
    },
    "snippet": {
      "lang": "ts",
      "code": "test(\"API response shape\", async ({ request }) => {\n  const res = await request.get(\"/api/users/1\");\n  await expect(res).toMatchSnapshot();\n});"
    },
    "summary": "Writing assertions for every field in a large JSON payload is tedious. Snapshots capture the whole thing and detect any change."
  },
  {
    "id": "s4-16",
    "section": "Architecture",
    "subtopic": "4.1 Page Object Model",
    "title": "POM vs Component Testing",
    "level": "adv",
    "why": "Component tests are faster and more focused; POM tests are more realistic. Both have a place.",
    "detail": {
      "why": "Component tests are faster and more focused; POM tests are more realistic. Both have a place.",
      "how": "POM for E2E flows; @playwright/experimental-ct-react for isolated component behavior.",
      "when": "Reach for this pattern when writing automated tests requiring isolation, resilient element selection, and reliable assertion handling."
    },
    "snippet": {
      "lang": "ts",
      "code": "import { test } from \"@playwright/experimental-ct-react\";\ntest(\"Button renders\", async ({ mount }) => {\n  const component = await mount(<Button>Save</Button>);\n  await expect(component).toBeVisible();\n});"
    },
    "summary": "Component tests are faster and more focused; POM tests are more realistic. Both have a place."
  },
  {
    "id": "s4-17",
    "section": "Architecture",
    "subtopic": "4.2 Project Patterns",
    "title": "State Machine Testing",
    "level": "adv",
    "why": "State machine bugs (e.g. going from step 1 to step 3 directly) are hard to catch without explicit transition testing.",
    "detail": {
      "why": "State machine bugs (e.g. going from step 1 to step 3 directly) are hard to catch without explicit transition testing.",
      "how": "Model states and transitions; write tests that walk all valid paths and verify invalid transitions are blocked.",
      "when": "For flows where the user can go back, skip steps, or cancel."
    },
    "snippet": {
      "lang": "ts",
      "code": "test(\"wizard: can advance and go back\", async ({ page }) => {\n  await page.goto(\"/wizard\");\n  await page.getByRole(\"button\", { name: \"Next\" }).click();\n  await expect(page).toHaveURL(/step-2/);\n  await page.getByRole(\"button\", { name: \"Back\" }).click();\n  await expect(page).toHaveURL(/step-1/);\n});"
    },
    "summary": "State machine bugs (e.g. going from step 1 to step 3 directly) are hard to catch without explicit transition testing."
  },
  {
    "id": "s4-11",
    "section": "Architecture",
    "subtopic": "4.3 POM Design",
    "title": "Component Object Model (COM)",
    "level": "adv",
    "why": "Monolithic Page Objects become bloated when pages contain reusable UI components like navbars, modals, or datatables.",
    "detail": {
      "why": "Monolithic Page Objects become bloated when pages contain reusable UI components like navbars, modals, or datatables.",
      "how": "Decompose page objects into smaller component classes (e.g. HeaderComponent, TableComponent) accepting a Locator in their constructor.",
      "when": "Ideal for enterprise SaaS applications with shared navigation headers, complex filter sidebars, or reusable modal dialogs."
    },
    "snippet": {
      "lang": "ts",
      "code": "export class TableComponent {\n  constructor(private readonly root: Locator) {}\n  async getRowText(index: number) { return this.root.locator('tr').nth(index).textContent(); }\n}"
    }
  },
  {
    "id": "s4-12",
    "section": "Architecture",
    "subtopic": "4.3 POM Design",
    "title": "Builder Pattern for Test Data",
    "level": "adv",
    "why": "Hardcoding test data objects across multiple test files creates high maintenance costs when API schemas change.",
    "detail": {
      "why": "Hardcoding test data objects across multiple test files creates high maintenance costs when API schemas change.",
      "how": "Implement a UserBuilder class with fluent chaining methods (e.g. withEmail(), withRole()) returning validated test payload objects.",
      "when": "Use in large test suites requiring dynamic user creation, multi-role access testing, or complex form payload generation."
    },
    "snippet": {
      "lang": "ts",
      "code": "const user = new UserBuilder().withRole('Admin').withStatus('Active').build();"
    }
  }
];

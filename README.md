# i18n Testing: Catching Missing Translations Automatically

Companion code for the Autonoma blog post 'i18n Testing: Catching Missing Translations Automatically'. Shows a next-i18next setup where a translation key exists in English but is missing from German, and a Playwright test that catches the missing key at render time.

> Companion code for the Autonoma blog post: **[i18n Testing: Catching Missing Translations Automatically](https://getautonoma.com/blog/i18n-testing-catching-missing-translations)**

## Requirements

Node 20+, a running Next.js dev server for the Playwright test

## Quickstart

```bash
git clone https://github.com/Autonoma-Tools/i18n-testing-catching-missing-translations.git
cd i18n-testing-catching-missing-translations
npm install && npx playwright install && BASE_URL=http://localhost:3000 npx playwright test
```

## Project structure

```
.
├── next-i18next.config.js
├── package.json
├── playwright.config.ts
├── public/
│   └── locales/
│       ├── en/common.json
│       └── de/common.json   # deliberately missing checkout.button.submit
├── src/
│   └── components/
│       └── CheckoutButton.jsx
├── tests/
│   └── missing-translation-key.spec.ts
└── examples/
    └── run-i18n-test.sh
```

- `src/` — primary source files for the snippets referenced in the blog post.
- `examples/` — runnable examples you can execute as-is.
- `docs/` — extended notes, diagrams, or supporting material (when present).

## About

This repository is maintained by [Autonoma](https://getautonoma.com) as reference material for the linked blog post. Autonoma builds autonomous AI agents that plan, execute, and maintain end-to-end tests directly from your codebase.

If something here is wrong, out of date, or unclear, please [open an issue](https://github.com/Autonoma-Tools/i18n-testing-catching-missing-translations/issues/new).

## License

Released under the [MIT License](./LICENSE) © 2026 Autonoma Labs.

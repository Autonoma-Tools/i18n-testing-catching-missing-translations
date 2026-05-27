/**
 * i18n missing-translation-key detection with Playwright.
 *
 * How to run (against a local Next.js dev server that serves the checkout page
 * at both the English and German locales):
 *
 *   npm install
 *   npx playwright install
 *   BASE_URL=http://localhost:3000 npx playwright test
 *
 * The idea: when i18next cannot resolve a key it falls back to rendering the
 * raw dotted key string (e.g. "checkout.button.submit"). We scan all visible
 * text on the rendered page and fail if anything looks like an untranslated
 * dotted key. The English page passes; the German page fails because
 * public/locales/de/common.json is missing checkout.button.submit.
 */
import { test, expect } from '@playwright/test';

const BASE_URL = process.env.BASE_URL || 'http://localhost:3000';

// Matches dotted lowercase identifiers like "checkout.button.submit" that leak
// into the UI when a translation key is not resolved. Requires at least two
// dots (three segments) to avoid flagging ordinary sentences or filenames.
const DOTTED_KEY_REGEX = /\b[a-z][a-z0-9]*\.[a-z][a-z0-9]*(\.[a-z][a-z0-9]*)+\b/i;

/**
 * Collect every visible text fragment on the page and return the ones that
 * look like untranslated translation keys.
 */
async function findUntranslatedKeys(page): Promise<string[]> {
  const texts = await page.locator('body').allInnerTexts();
  const fragments = texts
    .flatMap((block) => block.split(/\r?\n/))
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  return fragments.filter((fragment) => DOTTED_KEY_REGEX.test(fragment));
}

test('English locale renders no untranslated keys', async ({ page }) => {
  await page.goto(`${BASE_URL}/checkout`);
  await page.waitForLoadState('networkidle');

  const leaked = await findUntranslatedKeys(page);
  expect(
    leaked,
    `Found untranslated keys on the English page: ${JSON.stringify(leaked)}`,
  ).toEqual([]);
});

test('German locale renders no untranslated keys (catches the missing key)', async ({ page }) => {
  await page.goto(`${BASE_URL}/de/checkout`);
  await page.waitForLoadState('networkidle');

  const leaked = await findUntranslatedKeys(page);
  expect(
    leaked,
    `Found untranslated keys on the German page: ${JSON.stringify(leaked)}`,
  ).toEqual([]);
});

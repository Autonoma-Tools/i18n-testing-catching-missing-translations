#!/usr/bin/env bash
#
# End-to-end example: run the i18n missing-translation-key Playwright test.
#
# Prerequisites:
#   - Node 20+
#   - A Next.js dev server serving the checkout page at the English ("/checkout")
#     and German ("/de/checkout") locales, reachable at $BASE_URL.
#
# Usage:
#   ./examples/run-i18n-test.sh
#   BASE_URL=http://localhost:3000 ./examples/run-i18n-test.sh
#
set -euo pipefail

BASE_URL="${BASE_URL:-http://localhost:3000}"

echo "Installing dependencies..."
npm install

echo "Installing Playwright browsers..."
npx playwright install

echo "Running i18n missing-translation-key test against ${BASE_URL}..."
BASE_URL="${BASE_URL}" npx playwright test

echo "Done. The German-locale test fails when checkout.button.submit is missing from de/common.json."

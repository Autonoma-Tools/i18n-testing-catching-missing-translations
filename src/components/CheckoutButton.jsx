import { useTranslation } from 'next-i18next';

/**
 * CheckoutButton renders the order-submit button.
 *
 * It looks up the label via t('checkout.button.submit').
 *
 * NOTE ON THE MISSING-KEY BEHAVIOR:
 * The key `checkout.button.submit` exists in public/locales/en/common.json
 * but is DELIBERATELY absent from public/locales/de/common.json. When i18next
 * cannot resolve a key, its default behavior is to fall back to the raw key
 * string. So under the German locale this button renders the literal text
 * "checkout.button.submit" instead of a translated label. That untranslated
 * key string is exactly what the Playwright test in tests/ is designed to catch.
 */
export default function CheckoutButton() {
  const { t } = useTranslation('common');

  return (
    <button type="submit" className="checkout-button">
      {t('checkout.button.submit')}
    </button>
  );
}

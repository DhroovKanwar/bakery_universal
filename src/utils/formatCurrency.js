/**
 * Formats a number as a USD currency string.
 * Centralised so the currency/locale can be swapped in one place
 * once the Laravel backend supplies locale-aware pricing.
 */
export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount)
}

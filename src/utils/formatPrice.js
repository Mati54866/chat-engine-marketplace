/**
 * Parses a currency string (e.g. "$35" or "45.50") into a finite number.
 * Returns null if the input cannot be parsed as a valid non-negative price.
 */
export function parsePrice(rawPrice) {
  if (typeof rawPrice === 'number') {
    return Number.isFinite(rawPrice) && rawPrice >= 0 ? rawPrice : null
  }

  if (typeof rawPrice !== 'string') {
    return null
  }

  const normalized = rawPrice.replace(/,/g, '').replace(/[^0-9.]/g, '')
  if (!normalized || (normalized.match(/\./g) || []).length > 1) {
    return null
  }

  const parsed = parseFloat(normalized)
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : null
}

/**
 * Formats a numeric or string price using Intl.NumberFormat.
 */
export function formatPrice(amount, currency = 'USD', locale = 'en-US') {
  const numeric = parsePrice(amount)
  if (numeric === null) {
    return ''
  }

  try {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency,
      minimumFractionDigits: numeric % 1 === 0 ? 0 : 2,
      maximumFractionDigits: 2,
    }).format(numeric)
  } catch {
    return `$${numeric.toFixed(2)}`
  }
}

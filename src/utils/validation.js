const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * Validates an email address format for Chat Engine user registration.
 */
export function isValidEmail(email) {
  return typeof email === 'string' && EMAIL_PATTERN.test(email.trim())
}

/**
 * Checks that a Chat Engine user secret meets minimum length requirements.
 */
export function isValidSecret(secret, minLength = 6) {
  const safeMin = minLength > 0 ? minLength : 1
  return typeof secret === 'string' && secret.trim().length >= safeMin
}

/**
 * Validates that a listing price string or number is positive.
 */
export function isValidListingPrice(rawPrice) {
  if (typeof rawPrice === 'number') {
    return Number.isFinite(rawPrice) && rawPrice > 0
  }

  if (typeof rawPrice !== 'string') {
    return false
  }

  const cleaned = rawPrice.replace(/,/g, '').replace(/[^0-9.]/g, '')
  if (!cleaned || (cleaned.match(/\./g) || []).length > 1) {
    return false
  }

  const numeric = parseFloat(cleaned)
  return Number.isFinite(numeric) && numeric > 0
}

/**
 * Normalizes a username/email identifier for consistent lookups.
 */
export function normalizeUsername(username) {
  return typeof username === 'string' ? username.trim().toLowerCase() : ''
}

/**
 * Truncates text to `maxLength` characters with a trailing ellipsis.
 */
export function truncateText(text, maxLength = 100) {
  if (typeof text !== 'string') {
    return ''
  }

  const normalized = text.replace(/\s+/g, ' ').trim()
  if (normalized.length <= maxLength || maxLength <= 3) {
    return normalized
  }

  return `${normalized.slice(0, maxLength - 3).trimEnd()}...`
}

/**
 * Extracts up to two uppercase initials from a user's full name or username.
 */
export function getInitials(name, fallback = '?') {
  if (typeof name !== 'string') {
    return fallback
  }

  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) {
    return fallback
  }
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase()
  }

  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
}

/**
 * Returns the singular or plural word form based on `count`.
 */
export function pluralize(count, singular, plural = `${singular}s`) {
  return count === 1 ? singular : plural
}

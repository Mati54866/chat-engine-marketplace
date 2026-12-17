/**
 * Formats a timestamp or Date into a short human-readable time (e.g. "2:45 PM").
 */
export function formatMessageTime(input, locale = 'en-US') {
  if (!input) {
    return ''
  }

  const date = input instanceof Date ? input : new Date(input)
  if (Number.isNaN(date.getTime())) {
    return ''
  }

  return date.toLocaleTimeString(locale, {
    hour: 'numeric',
    minute: '2-digit',
  })
}

/**
 * Formats a timestamp into a concise relative string (e.g. "5m ago", "2d ago").
 */
export function formatRelativeTime(
  input,
  nowMs = Date.now(),
  locale = 'en-US'
) {
  if (!input) {
    return ''
  }

  const date = input instanceof Date ? input : new Date(input)
  const timestamp = date.getTime()
  if (Number.isNaN(timestamp)) {
    return ''
  }

  const diffSeconds = Math.max(0, Math.floor((nowMs - timestamp) / 1000))
  if (diffSeconds < 60) {
    return 'just now'
  }

  const diffMinutes = Math.floor(diffSeconds / 60)
  if (diffMinutes < 60) {
    return `${diffMinutes}m ago`
  }

  const diffHours = Math.floor(diffMinutes / 60)
  if (diffHours < 24) {
    return `${diffHours}h ago`
  }

  const diffDays = Math.floor(diffHours / 24)
  if (diffDays < 30) {
    return `${diffDays}d ago`
  }

  return date.toLocaleDateString(locale, {
    month: 'short',
    day: 'numeric',
  })
}

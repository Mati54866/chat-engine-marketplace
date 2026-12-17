function isBrowserStorageAvailable(key) {
  return (
    typeof key === 'string' &&
    key.length > 0 &&
    typeof window !== 'undefined' &&
    Boolean(window.localStorage)
  )
}

/**
 * Safely reads and parses a JSON value from localStorage.
 */
export function readStorage(key, fallback = null) {
  if (!isBrowserStorageAvailable(key)) {
    return fallback
  }

  try {
    const raw = window.localStorage.getItem(key)
    return raw === null ? fallback : JSON.parse(raw)
  } catch {
    return fallback
  }
}

/**
 * Safely serializes and writes a JSON value to localStorage.
 */
export function writeStorage(key, value) {
  if (!isBrowserStorageAvailable(key)) {
    return false
  }

  try {
    window.localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}

/**
 * Safely removes an entry from localStorage.
 */
export function removeStorage(key) {
  if (!isBrowserStorageAvailable(key)) {
    return false
  }

  try {
    window.localStorage.removeItem(key)
    return true
  } catch {
    return false
  }
}

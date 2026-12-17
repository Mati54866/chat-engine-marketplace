import { useEffect, useState } from 'react'

/**
 * Returns a debounced value that updates after `delayMs` without changes.
 */
export function useDebounce(value, delayMs = 250) {
  const [debouncedValue, setDebouncedValue] = useState(value)
  const safeDelay = Number.isFinite(delayMs) && delayMs >= 0 ? delayMs : 0

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value)
    }, safeDelay)

    return () => clearTimeout(timer)
  }, [value, safeDelay])

  return debouncedValue
}

export default useDebounce

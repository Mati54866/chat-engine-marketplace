import { useEffect, useState } from 'react'

/**
 * Subscribes to a CSS media query for responsive marketplace layouts.
 */
export function useMediaQuery(query, defaultMatches = false) {
  const [matches, setMatches] = useState(Boolean(defaultMatches))

  useEffect(() => {
    if (
      typeof query !== 'string' ||
      !query.trim() ||
      typeof window === 'undefined' ||
      !window.matchMedia
    ) {
      return
    }

    const mediaQueryList = window.matchMedia(query)
    setMatches(mediaQueryList.matches)

    const handleChange = (event) => {
      setMatches(event.matches)
    }

    if (typeof mediaQueryList.addEventListener === 'function') {
      mediaQueryList.addEventListener('change', handleChange)
      return () => mediaQueryList.removeEventListener('change', handleChange)
    }

    mediaQueryList.addListener(handleChange)
    return () => mediaQueryList.removeListener(handleChange)
  }, [query])

  return matches
}

export default useMediaQuery

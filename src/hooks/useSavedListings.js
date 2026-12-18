import { useCallback, useEffect, useState } from 'react'
import { readStorage, removeStorage, writeStorage } from '../utils/storage'

const SAVED_LISTINGS_KEY = 'chat-engine-marketplace:saved-listings'

/**
 * Persists bookmarked seller usernames in localStorage for quick access.
 */
export function useSavedListings() {
  const [savedUsernames, setSavedUsernames] = useState([])

  useEffect(() => {
    const initial = readStorage(SAVED_LISTINGS_KEY, [])
    if (Array.isArray(initial)) {
      const sanitized = Array.from(
        new Set(
          initial
            .filter((item) => typeof item === 'string')
            .map((item) => item.trim())
            .filter(Boolean)
        )
      )
      setSavedUsernames(sanitized)
    }
  }, [])

  const isSaved = useCallback(
    (username) => savedUsernames.includes(username),
    [savedUsernames]
  )

  const toggleSaved = useCallback((username) => {
    if (!username) {
      return
    }
    setSavedUsernames((prev) => {
      const next = prev.includes(username)
        ? prev.filter((item) => item !== username)
        : [username, ...prev]
      writeStorage(SAVED_LISTINGS_KEY, next)
      return next
    })
  }, [])

  const clearSaved = useCallback(() => {
    removeStorage(SAVED_LISTINGS_KEY)
    setSavedUsernames([])
  }, [])

  return {
    savedUsernames,
    count: savedUsernames.length,
    isSaved,
    toggleSaved,
    clearSaved,
  }
}

export default useSavedListings

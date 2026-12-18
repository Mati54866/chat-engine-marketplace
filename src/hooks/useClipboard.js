import { useCallback, useEffect, useRef, useState } from 'react'
import { copyToClipboard } from '../utils/clipboard'

/**
 * Manages copy-to-clipboard state with an automatic reset timeout.
 */
export function useClipboard(resetDelayMs = 2000) {
  const [copied, setCopied] = useState(false)
  const timerRef = useRef(null)
  const safeDelay =
    Number.isFinite(resetDelayMs) && resetDelayMs >= 0 ? resetDelayMs : 2000

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current)
      }
    }
  }, [])

  const copy = useCallback(
    async (text) => {
      const ok = await copyToClipboard(text)
      setCopied(ok)

      if (timerRef.current !== null) {
        clearTimeout(timerRef.current)
        timerRef.current = null
      }

      if (ok) {
        timerRef.current = setTimeout(() => {
          setCopied(false)
        }, safeDelay)
      }

      return ok
    },
    [safeDelay]
  )

  return { copied, copy }
}

export default useClipboard

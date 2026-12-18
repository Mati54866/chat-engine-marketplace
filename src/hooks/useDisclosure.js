import { useCallback, useState } from 'react'

/**
 * Controls open/close state for Ant Design modals, drawers, and popovers.
 */
export function useDisclosure(initialOpen = false) {
  const [isOpen, setIsOpen] = useState(Boolean(initialOpen))

  const open = useCallback(() => setIsOpen(true), [])
  const close = useCallback(() => setIsOpen(false), [])
  const toggle = useCallback(() => setIsOpen((prev) => !prev), [])

  return {
    isOpen,
    open,
    close,
    toggle,
  }
}

export default useDisclosure

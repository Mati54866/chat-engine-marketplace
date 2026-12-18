/**
 * Copies text to the clipboard with an SSR guard and textarea fallback.
 */
export async function copyToClipboard(text) {
  if (
    typeof text !== 'string' ||
    text.length === 0 ||
    typeof window === 'undefined' ||
    typeof document === 'undefined'
  ) {
    return false
  }

  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(text)
      return true
    } catch {
      // Fall through to legacy execCommand fallback
    }
  }

  try {
    const textarea = document.createElement('textarea')
    textarea.value = text
    textarea.setAttribute('readonly', '')
    textarea.style.position = 'fixed'
    textarea.style.opacity = '0'
    document.body.appendChild(textarea)
    textarea.select()
    const copied = document.execCommand('copy')
    document.body.removeChild(textarea)
    return copied
  } catch {
    return false
  }
}

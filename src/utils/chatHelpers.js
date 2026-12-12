/**
 * Finds the other participant in a 1-on-1 Chat Engine chat room.
 */
export function getOtherParticipant(chat, currentUsername) {
  const people = chat?.people
  if (!Array.isArray(people)) {
    return null
  }

  const match = people.find(
    (entry) => entry?.person?.username !== currentUsername
  )
  return match ? match.person : null
}

/**
 * Formats a direct-message chat title for a buyer-seller conversation.
 */
export function formatChatTitle(productName, sellerName) {
  const cleanProduct = (productName || '').trim()
  const cleanSeller = (sellerName || '').trim()

  if (cleanProduct && cleanSeller) {
    return `${cleanProduct} (${cleanSeller})`
  }
  return cleanProduct || cleanSeller || 'Marketplace Chat'
}

/**
 * Builds the payload expected by Chat Engine's get-or-create direct chat API.
 */
export function buildDirectChatPayload(usernames, title = '') {
  const uniqueUsers = Array.from(
    new Set((usernames || []).map((u) => String(u).trim()).filter(Boolean))
  )

  return {
    usernames: uniqueUsers,
    is_direct_chat: true,
    ...(title ? { title } : {}),
  }
}

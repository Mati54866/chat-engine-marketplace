/**
 * Finds the other participant in a 1-on-1 Chat Engine chat room.
 */
export function getOtherParticipant(chat, currentUsername) {
  const people = chat?.people
  if (!Array.isArray(people) || typeof currentUsername !== 'string') {
    return null
  }

  const normalizedCurrent = currentUsername.trim()
  const match = people.find(
    (entry) => entry?.person?.username && entry.person.username !== normalizedCurrent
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

/**
 * Checks whether the chat's last message is unread by `currentUsername`.
 */
export function hasUnreadMessages(chat, currentUsername) {
  const lastMessageId = chat?.last_message?.id
  if (!lastMessageId || !Array.isArray(chat?.people)) {
    return false
  }

  const participant = chat.people.find(
    (entry) => entry?.person?.username === currentUsername
  )
  if (!participant) {
    return false
  }

  return participant.last_read !== lastMessageId
}

/**
 * Returns a plain-text preview of the latest message in a Chat Engine chat.
 */
export function getLastMessagePreview(chat, maxLength = 60) {
  const rawText = chat?.last_message?.text || ''
  const cleaned = rawText.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim()
  if (!cleaned) {
    return 'No messages yet'
  }
  if (cleaned.length <= maxLength) {
    return cleaned
  }
  return `${cleaned.slice(0, maxLength - 3).trimEnd()}...`
}

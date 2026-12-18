import { parsePrice } from './formatPrice'

/**
 * Returns a seller's full display name from a Chat Engine user object.
 */
export function getSellerFullName(seller) {
  if (!seller) {
    return 'Unknown Seller'
  }
  const fullName = [seller.first_name, seller.last_name]
    .filter(Boolean)
    .join(' ')
    .trim()
  return fullName || seller.username || 'Unknown Seller'
}

/**
 * Filters marketplace listings by product title, description, or seller name.
 */
export function filterListings(listings, query = '') {
  if (!Array.isArray(listings)) {
    return []
  }

  const normalized = typeof query === 'string' ? query.trim().toLowerCase() : ''
  if (!normalized) {
    return listings
  }

  return listings.filter((seller) => {
    const product = seller?.custom_json?.product || ''
    const description = seller?.custom_json?.description || ''
    const sellerName = getSellerFullName(seller)

    return [product, description, sellerName].some((field) =>
      field.toLowerCase().includes(normalized)
    )
  })
}

/**
 * Returns a sorted copy of marketplace listings by price or product title.
 */
export function sortListings(listings, sortBy = 'default') {
  if (!Array.isArray(listings)) {
    return []
  }

  const copy = [...listings]

  switch (sortBy) {
    case 'price-asc':
      return copy.sort(
        (a, b) =>
          (parsePrice(a?.custom_json?.price) ?? 0) -
          (parsePrice(b?.custom_json?.price) ?? 0)
      )
    case 'price-desc':
      return copy.sort(
        (a, b) =>
          (parsePrice(b?.custom_json?.price) ?? 0) -
          (parsePrice(a?.custom_json?.price) ?? 0)
      )
    case 'title-asc':
      return copy.sort((a, b) =>
        (a?.custom_json?.product || '').localeCompare(
          b?.custom_json?.product || ''
        )
      )
    case 'default':
    default:
      return copy
  }
}

/**
 * Returns the minimum and maximum numeric listing prices across `listings`.
 */
export function getListingPriceRange(listings) {
  if (!Array.isArray(listings) || listings.length === 0) {
    return { min: null, max: null }
  }

  const prices = listings
    .map((item) => parsePrice(item?.custom_json?.price))
    .filter((price) => price !== null)

  if (prices.length === 0) {
    return { min: null, max: null }
  }

  return {
    min: Math.min(...prices),
    max: Math.max(...prices),
  }
}

/**
 * Groups marketplace listings by normalized seller username.
 */
export function groupListingsBySeller(listings) {
  if (!Array.isArray(listings)) {
    return {}
  }

  return listings.reduce((acc, listing) => {
    const key = (listing?.username || 'unknown').trim().toLowerCase()
    if (!acc[key]) {
      acc[key] = []
    }
    acc[key].push(listing)
    return acc
  }, {})
}

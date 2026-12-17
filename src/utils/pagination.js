/**
 * Slices a list of marketplace items into a 1-indexed page with metadata.
 */
export function paginateItems(items, page = 1, pageSize = 12) {
  if (!Array.isArray(items)) {
    return {
      items: [],
      page: 1,
      pageSize,
      totalItems: 0,
      totalPages: 1,
      hasPreviousPage: false,
      hasNextPage: false,
    }
  }

  const safePageSize =
    Number.isFinite(pageSize) && pageSize > 0 ? Math.floor(pageSize) : 12
  const totalItems = items.length
  const totalPages = Math.max(1, Math.ceil(totalItems / safePageSize))
  const numericPage = Number.isFinite(page) ? Math.floor(page) : 1
  const currentPage = Math.min(Math.max(1, numericPage), totalPages)
  const start = (currentPage - 1) * safePageSize

  return {
    items: items.slice(start, start + safePageSize),
    page: currentPage,
    pageSize: safePageSize,
    totalItems,
    totalPages,
    hasPreviousPage: currentPage > 1,
    hasNextPage: currentPage < totalPages,
  }
}

/**
 * Generates an inclusive page number range centered around `currentPage`.
 */
export function getPageRange(currentPage, totalPages, maxVisible = 5) {
  if (totalPages <= 0 || maxVisible <= 0) {
    return []
  }

  const count = Math.min(totalPages, maxVisible)
  const half = Math.floor(count / 2)
  let start = Math.max(1, currentPage - half)
  const end = Math.min(totalPages, start + count - 1)
  start = Math.max(1, end - count + 1)

  const pages = []
  for (let p = start; p <= end; p += 1) {
    pages.push(p)
  }
  return pages
}

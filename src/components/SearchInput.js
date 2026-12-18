import React from 'react'
import { Input } from 'antd'

const { Search } = Input

/**
 * Reusable Ant Design search bar for filtering marketplace listings.
 */
const SearchInput = ({
  value,
  onChange,
  onSearch,
  placeholder = 'Search textbooks or sellers...',
  allowClear = true,
  disabled = false,
  size = 'middle',
  className,
  style,
}) => {
  return (
    <Search
      value={value}
      onChange={(event) => onChange && onChange(event.target.value)}
      onSearch={(nextValue) => onSearch && onSearch(nextValue)}
      placeholder={placeholder}
      allowClear={allowClear}
      disabled={disabled}
      size={size}
      className={className}
      style={{ maxWidth: 420, ...style }}
    />
  )
}

export default SearchInput

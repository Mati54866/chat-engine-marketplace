import React from 'react'
import { Tag } from 'antd'

const COLOR_MAP = {
  default: 'blue',
  success: 'green',
  warning: 'orange',
  danger: 'red',
}

/**
 * Compact Ant Design tag for textbook condition, pricing, or seller status.
 */
const ListingBadge = ({ label, variant = 'default' }) => {
  if (!label) {
    return null
  }

  return <Tag color={COLOR_MAP[variant] || COLOR_MAP.default}>{label}</Tag>
}

export default ListingBadge

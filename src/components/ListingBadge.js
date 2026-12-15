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
const ListingBadge = ({ label, variant = 'default', icon, style }) => {
  if (!label) {
    return null
  }

  return (
    <Tag color={COLOR_MAP[variant] || COLOR_MAP.default} icon={icon} style={style}>
      {label}
    </Tag>
  )
}

export default ListingBadge

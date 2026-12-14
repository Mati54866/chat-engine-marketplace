import React from 'react'
import { Avatar, Badge } from 'antd'
import { getInitials } from '../utils/stringHelpers'

/**
 * Displays a seller avatar image or initials fallback with optional online status.
 */
const SellerAvatar = ({ name, src, online = false, size = 'default' }) => {
  const avatar = (
    <Avatar
      src={src || undefined}
      size={size}
      style={{ backgroundColor: '#1890ff', verticalAlign: 'middle' }}
    >
      {getInitials(name)}
    </Avatar>
  )

  if (!online) {
    return avatar
  }

  return (
    <Badge dot status="success" offset={[-2, 2]}>
      {avatar}
    </Badge>
  )
}

export default SellerAvatar

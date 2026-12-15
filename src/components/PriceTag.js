import React from 'react'
import { Typography } from 'antd'
import { formatPrice } from '../utils/formatPrice'

const { Text } = Typography

/**
 * Displays a formatted marketplace listing price with optional currency override.
 */
const PriceTag = ({ amount, currency = 'USD', strong = true, style }) => {
  const formatted = formatPrice(amount, currency)
  if (!formatted) {
    return null
  }

  return (
    <Text strong={strong} style={{ fontSize: 16, ...style }}>
      {formatted}
    </Text>
  )
}

export default PriceTag

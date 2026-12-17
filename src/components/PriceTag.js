import React from 'react'
import { Typography } from 'antd'
import { formatPrice } from '../utils/formatPrice'

const { Text } = Typography

/**
 * Displays a formatted marketplace listing price with optional currency override.
 */
const PriceTag = ({
  amount,
  currency = 'USD',
  locale = 'en-US',
  strong = true,
  className,
  style,
}) => {
  const formatted = formatPrice(amount, currency, locale)
  if (!formatted) {
    return null
  }

  return (
    <Text
      strong={strong}
      className={className}
      style={{ fontSize: 16, ...style }}
    >
      {formatted}
    </Text>
  )
}

export default PriceTag

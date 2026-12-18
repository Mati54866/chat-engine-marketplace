import React from 'react'
import { Button, Empty } from 'antd'

/**
 * Reusable Ant Design empty-state placeholder for listings and chat views.
 */
const EmptyState = ({
  description = 'No items found',
  image = Empty.PRESENTED_IMAGE_SIMPLE,
  actionLabel,
  onAction,
  className,
  style,
}) => {
  return (
    <div
      className={className}
      style={{ padding: '48px 16px', textAlign: 'center', ...style }}
    >
      <Empty image={image} description={description}>
        {actionLabel && onAction && (
          <Button type="primary" onClick={onAction}>
            {actionLabel}
          </Button>
        )}
      </Empty>
    </div>
  )
}

export default EmptyState

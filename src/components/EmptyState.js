import React from 'react'
import { Button, Empty } from 'antd'

/**
 * Reusable Ant Design empty-state placeholder for listings and chat views.
 */
const EmptyState = ({
  description = 'No items found',
  actionLabel,
  onAction,
}) => {
  return (
    <div style={{ padding: '48px 16px', textAlign: 'center' }}>
      <Empty description={description}>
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

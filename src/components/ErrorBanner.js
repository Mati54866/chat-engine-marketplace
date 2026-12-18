import React from 'react'
import { Alert, Button } from 'antd'

/**
 * Reusable Ant Design error banner with optional retry action.
 */
const ErrorBanner = ({
  message = 'Something went wrong',
  description,
  onRetry,
  onClose,
  closable = false,
  className,
  style,
}) => {
  return (
    <Alert
      type="error"
      showIcon
      closable={closable}
      onClose={onClose}
      message={message}
      description={description}
      className={className}
      action={
        onRetry ? (
          <Button size="small" danger onClick={onRetry}>
            Retry
          </Button>
        ) : undefined
      }
      style={{ marginBottom: 16, ...style }}
    />
  )
}

export default ErrorBanner

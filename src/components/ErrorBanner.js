import React from 'react'
import { Alert, Button } from 'antd'

/**
 * Reusable Ant Design error banner with optional retry action.
 */
const ErrorBanner = ({
  message = 'Something went wrong',
  description,
  onRetry,
  closable = false,
}) => {
  return (
    <Alert
      type="error"
      showIcon
      closable={closable}
      message={message}
      description={description}
      action={
        onRetry ? (
          <Button size="small" danger onClick={onRetry}>
            Retry
          </Button>
        ) : undefined
      }
      style={{ marginBottom: 16 }}
    />
  )
}

export default ErrorBanner

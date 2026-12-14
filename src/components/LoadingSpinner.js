import React from 'react'
import { Spin } from 'antd'

/**
 * Centered Ant Design loading spinner for marketplace and chat views.
 */
const LoadingSpinner = ({ tip = 'Loading...', size = 'large' }) => {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '48px 16px',
      }}
    >
      <Spin size={size} tip={tip} />
    </div>
  )
}

export default LoadingSpinner

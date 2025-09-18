import React from 'react'

export function Card({ children, variant = 'default', className = '', ...props }) {
  const baseClasses = 'bg-surface rounded-lg transition-all duration-150'
  
  const variants = {
    default: 'p-4 shadow-card',
    elevated: 'p-6 shadow-dialog',
    info: 'p-4 shadow-card border-l-4 border-primary'
  }

  return (
    <div
      className={`${baseClasses} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}
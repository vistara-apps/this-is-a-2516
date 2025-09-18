import React from 'react'

export function Button({ 
  children, 
  variant = 'primary', 
  size = 'md',
  className = '', 
  disabled = false,
  ...props 
}) {
  const baseClasses = 'inline-flex items-center justify-center font-medium rounded-lg transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-offset-2'
  
  const variants = {
    primary: 'bg-primary text-white hover:opacity-90 focus:ring-primary disabled:opacity-50',
    secondary: 'bg-surface text-text-primary border border-gray-200 hover:bg-gray-50 focus:ring-gray-300',
    destructive: 'bg-destructive text-white hover:opacity-90 focus:ring-destructive disabled:opacity-50',
    outline: 'border border-primary text-primary hover:bg-primary hover:text-white focus:ring-primary'
  }

  const sizes = {
    sm: 'px-3 py-2 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg'
  }

  return (
    <button
      className={`
        ${baseClasses} 
        ${variants[variant]} 
        ${sizes[size]} 
        ${disabled ? 'cursor-not-allowed' : 'cursor-pointer'}
        ${className}
      `}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  )
}
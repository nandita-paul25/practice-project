import React from 'react';
import { Button as BsButton } from 'react-bootstrap';

export const Button = ({ children, variant = 'primary', size = 'md', className = '', ...props }) => {
  // Map custom variant names to Bootstrap button classes
  const bsVariantMap = {
    primary: 'primary',
    secondary: 'secondary',
    outline: 'outline-primary',
    dark: 'dark',
    ghost: 'light',
  };

  const bsSizeMap = {
    sm: 'sm',
    md: undefined,
    lg: 'lg',
  };

  return (
    <BsButton
      variant={bsVariantMap[variant] || 'primary'}
      size={bsSizeMap[size]}
      className={`fw-semibold ${className}`}
      style={{
        borderRadius: '6px',
        fontWeight: '600',
        padding: size === 'md' ? '10px 20px' : undefined,
        backgroundColor: variant === 'primary' ? '#006aff' : undefined,
        borderColor: variant === 'primary' || variant === 'outline' ? '#006aff' : undefined,
        color: variant === 'outline' ? '#006aff' : undefined,
        ...props.style
      }}
      {...props}
    >
      {children}
    </BsButton>
  );
};

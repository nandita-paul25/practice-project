import React from 'react';
import { Button as BsButton } from 'react-bootstrap';
import './Button.css';

export const Button = ({ children, variant = 'primary', size = 'md', className = '', ...props }) => {
  const bsVariantMap = {
    primary: 'primary',
    secondary: 'secondary',
    outline: 'outline-primary',
    dark: 'dark',
    ghost: 'light',
  };

  const customVariantClass = {
    primary: 'zillow-btn-primary',
    outline: 'zillow-btn-outline',
    secondary: 'zillow-btn-secondary',
  }[variant] || 'zillow-btn-primary';

  const bsSizeMap = {
    sm: 'sm',
    md: undefined,
    lg: 'lg',
  };

  return (
    <BsButton
      variant={bsVariantMap[variant] || 'primary'}
      size={bsSizeMap[size]}
      className={`zillow-btn ${customVariantClass} ${className}`}
      style={{
        padding: size === 'md' ? '10px 20px' : undefined,
        ...props.style
      }}
      {...props}
    >
      {children}
    </BsButton>
  );
};

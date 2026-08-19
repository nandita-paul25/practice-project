import React from 'react';
import { Card as BsCard } from 'react-bootstrap';

export const Card = ({ children, className = '', style = {}, ...props }) => {
  return (
    <BsCard
      className={`border-1 shadow-sm rounded-3 overflow-hidden ${className}`}
      style={{
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
        ...style
      }}
      {...props}
    >
      {children}
    </BsCard>
  );
};

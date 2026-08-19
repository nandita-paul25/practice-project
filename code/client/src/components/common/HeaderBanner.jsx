import React from 'react';

export const HeaderBanner = ({ text, linkText, linkUrl }) => {
  return (
    <div style={{
      backgroundColor: '#092c4c',
      color: '#ffffff',
      fontSize: '13px',
      fontWeight: '600',
      padding: '10px 16px',
      textAlign: 'center',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '8px'
    }}>
      <span>{text}</span>
      {linkText && (
        <a href={linkUrl || '#'} style={{ color: '#006aff', textDecoration: 'underline' }}>
          {linkText}
        </a>
      )}
    </div>
  );
};

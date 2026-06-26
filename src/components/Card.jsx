import React from 'react';
import './Card.css';

const Card = ({ children, className = '', variant = 'default', padding = 'p-4', onClick }) => {
  const baseClass = 'card';
  const variantClass = `card-${variant}`;
  
  return (
    <div 
      className={`${baseClass} ${variantClass} ${padding} ${className}`}
      onClick={onClick}
      style={{ cursor: onClick ? 'pointer' : 'default' }}
    >
      {children}
    </div>
  );
};

export default Card;

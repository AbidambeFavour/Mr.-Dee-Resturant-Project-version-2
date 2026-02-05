import React from 'react';

const Card = ({ children, className = '', hover = false, padding = true, onClick }) => {
  const baseStyles = 'bg-white rounded-lg shadow-card';
  const hoverStyles = hover ? 'hover:shadow-card-hover transition-shadow duration-200 cursor-pointer' : '';
  const paddingStyles = padding ? 'p-6' : '';
  
  return (
    <div 
      className={`${baseStyles} ${hoverStyles} ${paddingStyles} ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
};

export default Card;

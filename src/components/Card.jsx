import React from 'react';

const Card = ({ children, className = '', hover = true, ...props }) => {
  return (
    <div className={`card-dark ${hover ? 'hover:scale-[1.02]' : ''} ${className}`} {...props}>
      {children}
    </div>
  );
};

export default Card;


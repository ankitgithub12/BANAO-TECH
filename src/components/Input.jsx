import React from 'react';

const Input = ({ label, error, className = '', ...props }) => {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      {label && <label className="text-sm font-medium text-[color:--color-text-dim]">{label}</label>}
      <input
        className={`bg-[color:--color-surface] border border-[color:--color-border-main] rounded-xl px-4 py-3 text-[color:--color-text-main] focus:outline-none focus:border-primary-purple transition-colors ${error ? 'border-red-500' : ''}`}
        {...props}
      />
      {error && <span className="text-xs text-red-500">{error}</span>}
    </div>
  );
};

export default Input;

import React from 'react';

const Button = ({
  children,
  variant = 'primary',
  className = '',
  ...props
}) => {
  const baseStyles = "px-6 py-3 rounded-full font-semibold transition-all duration-300 transform active:scale-95 flex items-center justify-center gap-2 text-sm md:text-base";

  const variants = {
    primary: "bg-gradient-primary text-white hover:shadow-[0_0_20px_rgba(255,126,179,0.4)] hover:scale-105",
    secondary: "bg-[color:--color-overlay] text-[color:--color-text-main] backdrop-blur-sm border border-[color:--color-border-main] hover:bg-[color:--color-overlay-strong]",
    outline: "border-2 border-primary-purple text-primary-purple hover:bg-primary-purple hover:text-white",
    ghost: "text-[color:--color-text-dim] hover:text-[color:--color-text-main]",
    dark: "bg-[color:--color-bg-main] text-[color:--color-text-main] border border-[color:--color-border-main] hover:border-[color:--color-overlay-strong]"
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;

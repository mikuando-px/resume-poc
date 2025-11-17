import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'tertiary';
  size?: 'xs' | 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  ...props
}) => {
  const baseStyles = 'rounded-md font-bold transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2';
  
  const variantStyles = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    tertiary: 'bg-transparent text-purple-700 underline hover:bg-purple-25 focus:bg-purple-50 focus:ring-purple-700',
  };
  
  const sizeStyles = {
    xs: 'h-[25px] min-w-[88px] px-4 py-1 text-button',
    sm: 'h-9 min-w-[88px] px-6 py-[6px] text-button',
    md: 'h-12 min-w-[120px] px-8 py-3 text-button',
    lg: 'h-14 min-w-[136px] p-4 text-button',
  };
  
  return (
    <button
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};


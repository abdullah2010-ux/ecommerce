import React from 'react';
import { motion, HTMLMotionProps } from 'motion/react';

interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  variant?: 'primary' | 'secondary' | 'outline' | 'glass' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  icon?: React.ReactNode;
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  children,
  icon,
  fullWidth = false,
  className = '',
  disabled,
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-medium tracking-widest uppercase transition-all duration-300 rounded-none disabled:opacity-50 disabled:cursor-not-allowed';

  const sizeStyles = {
    sm: 'text-xs px-4 py-2.5 gap-2',
    md: 'text-xs px-7 py-4 gap-2.5',
    lg: 'text-sm px-9 py-5 gap-3',
  };

  const variantStyles = {
    primary: 'bg-black text-white hover:bg-neutral-800 active:bg-neutral-900 border border-black',
    secondary: 'bg-[#eeedf7] text-[#1a1b22] hover:bg-[#e3e1ec] active:bg-[#dad9e3]',
    outline: 'border border-black text-black bg-transparent hover:bg-black hover:text-white',
    glass: 'glass-panel text-black hover:bg-black hover:text-white border border-[#c4c7c7]',
    ghost: 'bg-transparent text-black hover:bg-black/5',
  };

  return (
    <motion.button
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      whileHover={{ y: disabled ? 0 : -1 }}
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${
        fullWidth ? 'w-full' : ''
      } ${className}`}
      disabled={disabled}
      {...props}
    >
      {children}
      {icon && <span className="flex-shrink-0">{icon}</span>}
    </motion.button>
  );
};

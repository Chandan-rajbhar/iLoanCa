import React from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'light' | 'ghost' | 'success';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-accent text-onAccent hover:bg-accentHover active:bg-accentActive shadow-card',
  secondary:
    'bg-primary text-onPrimary hover:bg-heroDeep active:opacity-95 shadow-card',
  outline:
    'bg-surface text-primary border-[1.5px] border-primary hover:bg-primarySoft active:bg-tint',
  light:
    'bg-surface text-accentBright border border-border hover:bg-tint shadow-card',
  ghost:
    'bg-transparent text-primary hover:bg-tint',
  success:
    'bg-success text-onPrimary hover:opacity-95 shadow-card',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'min-h-[40px] px-3.5 py-2 text-xs',
  md: 'min-h-[46px] px-5 py-2.5 text-sm',
  lg: 'min-h-[52px] px-6 py-3 text-[15px]',
};

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  children,
  ...rest
}) => {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 active:scale-[0.99] disabled:opacity-50 disabled:pointer-events-none ${variantClasses[variant]} ${sizeClasses[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
};

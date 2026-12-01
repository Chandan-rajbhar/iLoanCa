import React from 'react';

export type CategoryAccent = 'conforming' | 'government' | 'veterans' | 'jumbo';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  accentStrip?: CategoryAccent;
  tinted?: boolean;
  className?: string;
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({
  children,
  accentStrip: _accentStrip,
  tinted = false,
  className = '',
  onClick,
  ...rest
}) => {
  void _accentStrip;
  const base = `relative overflow-hidden rounded-2xl border border-border shadow-card ${
    tinted ? 'bg-tint' : 'bg-surface'
  } ${onClick ? 'cursor-pointer transition-transform active:scale-[0.99]' : ''} ${className}`;

  if (onClick) {
    return (
      <div
        role="button"
        tabIndex={0}
        onClick={onClick}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onClick();
          }
        }}
        className={`${base} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary`}
        {...rest}
      >
        {children}
      </div>
    );
  }

  return (
    <div className={base} {...rest}>
      {children}
    </div>
  );
};

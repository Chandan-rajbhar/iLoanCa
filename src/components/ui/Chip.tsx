import React from 'react';
import { CategoryAccent } from './Card';

const chipColors: Record<CategoryAccent | 'neutral' | 'success', string> = {
  conforming: 'bg-catConformingBg text-catConformingInk',
  government: 'bg-catGovBg text-catGovInk',
  veterans: 'bg-catVaBg text-catVaInk',
  jumbo: 'bg-catJumboBg text-catJumboInk',
  neutral: 'bg-tint text-muted',
  success: 'bg-successSoft text-success',
};

interface ChipProps {
  children: React.ReactNode;
  tone?: CategoryAccent | 'neutral' | 'success';
  className?: string;
}

export const Chip: React.FC<ChipProps> = ({
  children,
  tone = 'conforming',
  className = '',
}) => {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider ${chipColors[tone]} ${className}`}
    >
      {children}
    </span>
  );
};

interface EyebrowProps {
  children: React.ReactNode;
  light?: boolean;
}

export const Eyebrow: React.FC<EyebrowProps> = ({ children, light = false }) => (
  <div className="flex items-center gap-1.5">
    <span className="h-1.5 w-1.5 rounded-full bg-accentBright shrink-0" aria-hidden="true" />
    <span
      className={`text-[11px] font-bold uppercase tracking-[0.12em] ${
        light ? 'text-accentSoft' : 'text-accentBright'
      }`}
    >
      — {children}
    </span>
  </div>
);

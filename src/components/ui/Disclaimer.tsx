import React from 'react';
import { Info } from 'lucide-react';
import { config } from '../../config';

interface DisclaimerProps {
  variant?: 'rates' | 'eligibility' | 'savings' | 'general';
  className?: string;
}

const copyByVariant: Record<NonNullable<DisclaimerProps['variant']>, string> = {
  rates:
    'Sample wholesale rates shown for illustration only and are not a commitment to lend. All loans subject to credit approval. Rates and terms subject to change without notice.',
  eligibility:
    'Minimums are typical lender guidelines, not guarantees. Your loan officer confirms what applies. All loans subject to credit approval.',
  savings:
    'Estimated savings and closing-cost credits depend on loan eligibility, program guidelines, and market pricing. Not a commitment to lend.',
  general:
    'Save Financial · NMLS #' +
    config.nmlsCompany +
    ' · CA DRE #' +
    config.dreCompany +
    '. Equal Housing Opportunity. All loans subject to credit approval. Rates and terms subject to change without notice.',
};

export const Disclaimer: React.FC<DisclaimerProps> = ({
  variant = 'general',
  className = '',
}) => {
  return (
    <div
      className={`rounded-xl border border-border bg-section px-3.5 py-2.5 text-[11px] leading-relaxed text-muted flex items-start gap-2 ${className}`}
    >
      <Info className="w-3.5 h-3.5 shrink-0 mt-0.5 text-primary" aria-hidden="true" />
      <p>{copyByVariant[variant]}</p>
    </div>
  );
};

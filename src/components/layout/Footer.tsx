import React from 'react';
import { Home } from 'lucide-react';
import { config } from '../../config';
import { useAppState } from '../../hooks/useAppState';

export const Footer: React.FC = () => {
  const { navigate } = useAppState();

  return (
    <footer className="mt-4 px-4 pt-3 pb-5 text-center space-y-1">
      <div className="inline-flex items-center justify-center gap-1.5 text-primary">
        <Home className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="text-[10px] font-bold uppercase tracking-wider">
          Equal Housing Opportunity · NMLS #{config.nmlsCompany} · DRE #{config.dreCompany}
        </span>
      </div>

      <p className="text-[10px] text-muted">
        All loans subject to credit approval.{' '}
        <button
          type="button"
          onClick={() => navigate('about')}
          className="font-semibold text-primary underline"
        >
          Disclosures &amp; Terms
        </button>
      </p>
    </footer>
  );
};

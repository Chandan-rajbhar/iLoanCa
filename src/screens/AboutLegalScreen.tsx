import React from 'react';
import { Accessibility, ExternalLink, Lock, Scale, ShieldCheck } from 'lucide-react';
import { config } from '../config';
import { Card } from '../components/ui/Card';
import { Chip } from '../components/ui/Chip';

export const AboutLegalScreen: React.FC = () => {
  return (
    <div className="px-4 pt-3 pb-6 space-y-4">
      <h1 className="font-serif text-[26px] font-bold text-primary leading-tight">
        About {config.appName} &amp;{' '}
        <span className="italic font-semibold text-accentBright">Compliance</span>
      </h1>

      <Card accentStrip="conforming" className="p-4 space-y-3">
        <div className="flex flex-wrap gap-1.5">
          <Chip tone="conforming">NMLS #{config.nmlsCompany}</Chip>
          <Chip tone="government">CA DRE #{config.dreCompany}</Chip>
          <Chip tone="success">Equal Housing Opportunity</Chip>
        </div>

        <p className="text-xs text-ink leading-relaxed">
          <strong>{config.appName}</strong> ({config.tagline}) is an independent California
          mortgage brokerage founded in {config.trustStats.foundedYear}. Rather than selling a
          single retail bank&apos;s rate sheet, we compare {config.trustStats.lendersShopped}{' '}
          wholesale lenders across all {config.trustStats.countiesServed} California counties.
        </p>

        <a
          href={config.nmlsConsumerAccessUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-primary underline"
        >
          <span>Verify NMLS #{config.nmlsCompany} on NMLS Consumer Access</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </Card>

      <Card className="p-4 space-y-2.5">
        <div className="flex items-center gap-2 text-primary">
          <ShieldCheck className="w-4 h-4 text-accentBright" />
          <h2 className="text-sm font-bold">Rate &amp; Eligibility Disclaimer</h2>
        </div>
        <p className="text-xs text-muted leading-relaxed">
          All loans subject to credit approval. Rates and terms subject to change without notice.
          Calculators, loan limits, and eligibility matches provide educational estimates only and
          do not constitute a Loan Estimate or commitment to lend.
        </p>
      </Card>

      <Card className="p-4 space-y-2.5">
        <div className="flex items-center gap-2 text-primary">
          <Lock className="w-4 h-4 text-success" />
          <h2 className="text-sm font-bold">Privacy Policy &amp; Data Security</h2>
        </div>
        <p className="text-xs text-muted leading-relaxed">
          We never ask for or collect your Social Security Number (SSN) during rate quote
          discovery. In this demo application, uploaded files and signatures stay strictly in local
          browser memory and are never transmitted or sold to third-party lead aggregators.
        </p>
      </Card>

      <Card className="p-4 space-y-2.5">
        <div className="flex items-center gap-2 text-primary">
          <Scale className="w-4 h-4 text-primary" />
          <h2 className="text-sm font-bold">Terms of Use &amp; Affiliated Business</h2>
        </div>
        <p className="text-xs text-muted leading-relaxed">
          Save Financial shares common affiliation with {config.affiliatedCompany.name}. Borrowers
          are never required to use either company as a condition of receiving mortgage financing
          or real estate representation.
        </p>
      </Card>

      <Card className="p-4 space-y-2.5">
        <div className="flex items-center gap-2 text-primary">
          <Accessibility className="w-4 h-4 text-primary" />
          <h2 className="text-sm font-bold">Accessibility Statement</h2>
        </div>
        <p className="text-xs text-muted leading-relaxed">
          This interface is engineered for WCAG AA contrast, keyboard navigation, ARIA landmarks,
          and reduced-motion preferences. For assistance or accommodations, call{' '}
          <a href={config.primaryPhoneHref} className="font-bold text-primary underline">
            {config.primaryPhoneDisplay}
          </a>
          .
        </p>
      </Card>
    </div>
  );
};

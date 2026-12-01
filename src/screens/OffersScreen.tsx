import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Info, ShieldCheck, Upload } from 'lucide-react';
import { config } from '../config';
import { useAppState } from '../hooks/useAppState';
import { formatCurrency } from '../lib/services';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Chip } from '../components/ui/Chip';

export const OffersScreen: React.FC = () => {
  const { openSheet, navigate } = useAppState();
  const [purchasePrice, setPurchasePrice] = useState(950_000);

  const estimatedCredit = Math.round(purchasePrice * config.affiliatedCompany.creditRate);

  return (
    <div className="px-4 pt-3 pb-6 space-y-5">
      <h1 className="font-serif text-[26px] font-bold text-primary leading-tight">
        $500 Guarantee &amp;{' '}
        <span className="italic font-semibold text-accentBright">1% Realty Credit</span>
      </h1>

      {/* $500 Best Price Guarantee */}
      <section className="rounded-2xl bg-accent text-onAccent p-5 space-y-3 shadow-card">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-onAccent/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>$500 Best Price Guarantee</span>
        </div>

        <h2 className="font-serif text-2xl font-bold leading-snug">
          Show us a lower locked offer.{' '}
          <span className="italic underline">We beat it or send you $500.</span>
        </h2>

        <p className="text-xs text-onAccent/95 leading-relaxed">
          Applies to fixed-rate Conventional Conforming, FHA, or VA loans of{' '}
          <strong>$200,000 or more</strong>. Offers from FDIC-insured banks, credit unions, and
          builder-preferred lenders are excluded.
        </p>

        <div className="rounded-xl bg-surface text-ink p-3.5 space-y-2 text-xs">
          <p className="font-bold text-primary">How to Claim in 3 Steps:</p>
          <ol className="space-y-1.5 list-decimal pl-4 text-muted">
            <li>Upload a competitor&apos;s initial Loan Estimate so we can try to beat it.</li>
            <li>
              If we cannot beat it, lock with them and send the locked Loan Estimate within{' '}
              <strong className="text-ink">1 business day</strong>.
            </li>
            <li>
              Send your signed Closing Disclosure &amp; Promissory Note within{' '}
              <strong className="text-ink">10 business days of funding</strong> to receive a $500
              check.
            </li>
          </ol>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
          <button
            type="button"
            onClick={() => openSheet({ type: 'competitor-le' })}
            className="min-h-[44px] rounded-lg bg-surface text-ink px-4 py-2 text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm hover:bg-tint"
          >
            <Upload className="w-4 h-4 text-accentBright" />
            <span>Upload Competitor LE</span>
          </button>
          <button
            type="button"
            onClick={() => openSheet({ type: 'guarantee-terms' })}
            className="min-h-[44px] rounded-lg bg-onAccent/15 text-onAccent px-4 py-2 text-xs font-bold hover:bg-onAccent/25"
          >
            Full Terms &amp; Exclusions
          </button>
        </div>
      </section>

      {/* 1% Closing-Cost Credit via Portfolio Home Realty */}
      <Card accentStrip="conforming" className="p-4 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <Chip tone="conforming">Sister Brokerage</Chip>
          <span className="text-xs font-bold text-success">Up to 1% Credit</span>
        </div>

        <div>
          <h2 className="font-serif text-xl font-bold text-primary">
            1% Closing-Cost Credit with {config.affiliatedCompany.name}
          </h2>
          <p className="text-xs text-muted mt-1 leading-relaxed">
            Pair your Save Financial mortgage with representation from our sister brokerage{' '}
            {config.affiliatedCompany.name} to receive a closing-cost credit equal to 1% of the
            purchase price on eligible California transactions.
          </p>
        </div>

        <div className="rounded-xl bg-tint p-3.5 space-y-2 border border-border">
          <div className="flex justify-between text-xs font-semibold">
            <span className="text-muted">Target Purchase Price</span>
            <span className="font-bold text-primary tabular-nums">
              {formatCurrency(purchasePrice)}
            </span>
          </div>
          <input
            type="range"
            min={300000}
            max={3000000}
            step={25000}
            value={purchasePrice}
            onChange={(e) => setPurchasePrice(Number(e.target.value))}
            aria-label="Purchase price for 1% credit estimate"
            className="w-full accent-accent"
          />
          <div className="flex items-center justify-between pt-1 border-t border-border">
            <span className="text-xs font-bold text-ink">Estimated 1% Credit</span>
            <span className="font-serif text-2xl font-bold text-success tabular-nums">
              {formatCurrency(estimatedCredit)}
            </span>
          </div>
        </div>

        {/* Prominent Affiliated Business Arrangement Disclosure */}
        <div className="rounded-xl border border-warning/30 bg-warningSoft p-3.5 text-[11px] text-ink space-y-1.5">
          <div className="flex items-center gap-1.5 font-bold text-warning">
            <Info className="w-4 h-4 shrink-0" />
            <span>Affiliated Business Arrangement Disclosure Notice</span>
          </div>
          <p className="leading-relaxed">
            Save Financial (NMLS #{config.nmlsCompany}) and {config.affiliatedCompany.name} share
            common ownership/affiliation. <strong>You are NOT required to use</strong>{' '}
            {config.affiliatedCompany.name} to obtain a loan from Save Financial, nor are you
            required to use Save Financial to buy or sell a property through{' '}
            {config.affiliatedCompany.name}. You are free to shop independently with any real
            estate brokerage or lender.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs text-muted">
          <CheckCircle2 className="w-4 h-4 text-success shrink-0" />
          <span>Credit applied directly toward eligible lender/title closing costs at escrow.</span>
        </div>

        <Button
          variant="primary"
          fullWidth
          onClick={() => navigate('quote', { homeValue: purchasePrice })}
        >
          <span>Apply Credit to My Quote</span>
          <ArrowRight className="w-4 h-4" />
        </Button>
      </Card>
    </div>
  );
};

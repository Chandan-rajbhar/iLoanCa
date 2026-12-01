import React, { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { useAppState } from '../hooks/useAppState';
import { CreditTier, IncomeSource, LoanGoal, matchLoanPrograms } from '../lib/eligibility';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Chip } from '../components/ui/Chip';

export const ProgramMatcherScreen: React.FC = () => {
  const { navigate } = useAppState();

  const [incomeSource, setIncomeSource] = useState<IncomeSource>('w2');
  const [goal, setGoal] = useState<LoanGoal>('purchase');
  const [creditTier, setCreditTier] = useState<CreditTier>('700-739');
  const [downPaymentPct, setDownPaymentPct] = useState(10);
  const [isVeteran, setIsVeteran] = useState(false);
  const [isFirstTimeBuyer, setIsFirstTimeBuyer] = useState(true);
  const [showResults, setShowResults] = useState(false);

  const recommendations = useMemo(
    () =>
      matchLoanPrograms({
        incomeSource,
        goal,
        creditTier,
        downPaymentPct,
        isVeteran,
        isFirstTimeBuyer,
        hasBankStatements12Mo: incomeSource === 'self-employed',
      }),
    [incomeSource, goal, creditTier, downPaymentPct, isVeteran, isFirstTimeBuyer]
  );

  return (
    <div className="px-4 pt-3 pb-6 space-y-4">
      <h1 className="font-serif text-[26px] font-bold text-primary leading-tight">
        Help Me Choose the{' '}
        <span className="italic font-semibold text-accentBright">Right Loan</span>
      </h1>

      <Card className="p-4 space-y-4">
        {/* Q1: Required first question: "How do you earn your income?" */}
        <div className="space-y-2">
          <label className="block text-xs font-bold text-primary">
            1. How do you earn your income?
          </label>
          <div className="grid grid-cols-2 gap-2">
            {(
              [
                ['w2', 'W-2 Employee'],
                ['self-employed', 'Self-Employed / 1099'],
                ['investor', 'Investor (Rental)'],
                ['retired', 'Retired with Assets'],
              ] as [IncomeSource, string][]
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setIncomeSource(id);
                  setShowResults(true);
                }}
                className={`min-h-[44px] px-3 py-2 rounded-xl border text-xs font-semibold text-left ${
                  incomeSource === id
                    ? 'bg-primary text-onPrimary border-primary'
                    : 'bg-section text-ink border-border hover:bg-tint'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Q2: Goal */}
        <div className="space-y-2">
          <label className="block text-xs font-bold text-primary">2. What is your goal?</label>
          <div className="grid grid-cols-2 gap-2">
            {(
              [
                ['purchase', 'Buy a Home'],
                ['refinance', 'Refinance'],
                ['heloc', 'Tap Equity (HELOC)'],
                ['investment', 'Investment Property'],
              ] as [LoanGoal, string][]
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setGoal(id);
                  setShowResults(true);
                }}
                className={`min-h-[42px] px-3 py-2 rounded-xl border text-xs font-semibold text-left ${
                  goal === id
                    ? 'bg-primary text-onPrimary border-primary'
                    : 'bg-section text-ink border-border hover:bg-tint'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Q3: Credit Tier */}
        <div className="space-y-2">
          <label className="block text-xs font-bold text-primary">
            3. Estimated credit range
          </label>
          <div className="grid grid-cols-2 gap-2">
            {(
              [
                ['740+', 'Excellent (740+)'],
                ['700-739', 'Good (700–739)'],
                ['640-699', 'Fair (640–699)'],
                ['below-640', 'Below 640'],
              ] as [CreditTier, string][]
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setCreditTier(id);
                  setShowResults(true);
                }}
                className={`min-h-[40px] px-3 py-2 rounded-xl border text-xs font-semibold text-left ${
                  creditTier === id
                    ? 'bg-accent text-onAccent border-accent'
                    : 'bg-section text-ink border-border hover:bg-tint'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Q4: Down payment */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-primary">
            <span>4. Down payment / equity</span>
            <span className="text-accentBright tabular-nums">{downPaymentPct}%</span>
          </div>
          <div className="grid grid-cols-5 gap-1.5">
            {[0, 3, 10, 20, 25].map((pct) => (
              <button
                key={pct}
                type="button"
                onClick={() => {
                  setDownPaymentPct(pct);
                  setShowResults(true);
                }}
                className={`min-h-[40px] rounded-lg border text-xs font-bold ${
                  downPaymentPct === pct
                    ? 'bg-primary text-onPrimary border-primary'
                    : 'bg-section text-ink border-border'
                }`}
              >
                {pct}%
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 pt-1 text-xs">
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={isVeteran}
                onChange={(e) => {
                  setIsVeteran(e.target.checked);
                  setShowResults(true);
                }}
                className="h-4 w-4 accent-primary"
              />
              <span className="font-medium text-ink">Active Military / Veteran</span>
            </label>
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={isFirstTimeBuyer}
                onChange={(e) => {
                  setIsFirstTimeBuyer(e.target.checked);
                  setShowResults(true);
                }}
                className="h-4 w-4 accent-primary"
              />
              <span className="font-medium text-ink">First-Time Buyer</span>
            </label>
          </div>
        </div>

        <Button
          variant="primary"
          fullWidth
          onClick={() => setShowResults(true)}
        >
          <Sparkles className="w-4 h-4" />
          <span>Show Ranked Matches</span>
        </Button>
      </Card>

      {/* Ranked Results */}
      {(showResults || recommendations.length > 0) && (
        <section className="space-y-2.5" aria-live="polite">
          <h2 className="font-serif text-lg font-bold text-primary">
            Top Ranked Programs for You
          </h2>
          {recommendations.map((rec, idx) => (
            <Card
              key={rec.programId}
              onClick={() => navigate('program-detail', { programId: rec.programId })}
              className="p-4 space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-primary text-onPrimary text-xs font-bold flex items-center justify-center">
                    {idx + 1}
                  </span>
                  <h3 className="text-sm font-bold text-primary">{rec.programName}</h3>
                </div>
                <Chip tone={idx === 0 ? 'veterans' : 'conforming'}>{rec.badge}</Chip>
              </div>
              <p className="text-xs text-muted leading-relaxed flex items-start gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-success shrink-0 mt-0.5" />
                <span>{rec.reason}</span>
              </p>
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-accentBright">
                <span>View guidelines &amp; docs</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Card>
          ))}
        </section>
      )}
    </div>
  );
};

import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  Coins,
  Home,
  MapPin,
  RefreshCw,
} from 'lucide-react';
import { useAppState } from '../hooks/useAppState';
import { CreditTier, IncomeSource, LoanGoal, matchLoanPrograms } from '../lib/eligibility';
import { formatCurrency, quoteService, QuoteSubmissionResponse } from '../lib/services';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Chip } from '../components/ui/Chip';

const GOALS: { id: LoanGoal; label: string; sub: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'purchase', label: 'Buy a Home', sub: 'Primary or 2nd home', icon: Home },
  { id: 'refinance', label: 'Refinance', sub: 'Lower rate or cash-out', icon: RefreshCw },
  { id: 'heloc', label: 'Tap Equity (HELOC)', sub: 'Keep low 1st mortgage', icon: Coins },
  { id: 'investment', label: 'Buy Investment Property', sub: 'DSCR or agency rental', icon: Building2 },
];

const CREDIT_TIERS: { id: CreditTier; label: string; note: string }[] = [
  { id: '740+', label: 'Excellent (740+)', note: 'Top wholesale tier' },
  { id: '700-739', label: 'Good (700–739)', note: 'Prime qualifying' },
  { id: '640-699', label: 'Fair (640–699)', note: 'Conforming / Non-QM' },
  { id: 'below-640', label: 'Below 640', note: 'FHA / VA / Specialty' },
];

export const QuoteScreen: React.FC = () => {
  const { routeParams, addSubmittedLead, navigate, showToast } = useAppState();

  const [step, setStep] = useState(1);
  const [goal, setGoal] = useState<LoanGoal>(routeParams.quoteGoal ?? 'purchase');
  const [cityOrZip, setCityOrZip] = useState(routeParams.quoteCity ?? 'Newport Beach, CA 92660');
  const [homeValue, setHomeValue] = useState(routeParams.homeValue ?? 1_050_000);
  const [downPaymentDollar, setDownPaymentDollar] = useState(
    Math.round((routeParams.homeValue ?? 1_050_000) * 0.2)
  );
  const [currentLoanBalance, setCurrentLoanBalance] = useState(580_000);
  const [creditTier, setCreditTier] = useState<CreditTier>('740+');
  const [incomeSource, setIncomeSource] = useState<IncomeSource>('w2');

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [tcpaConsent, setTcpaConsent] = useState(false); // Required unchecked by default
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<QuoteSubmissionResponse | null>(null);

  const downPct = homeValue > 0 ? Math.round((downPaymentDollar / homeValue) * 100) : 20;

  const handleNext = () => {
    setFormError('');
    if (step === 2 && !cityOrZip.trim()) {
      setFormError('Please enter a California city or ZIP code.');
      return;
    }
    setStep((s) => Math.min(4, s + 1));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!fullName.trim()) {
      setFormError('Please enter your full name.');
      return;
    }
    if (!email.includes('@') || !email.includes('.')) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 10) {
      setFormError('Please enter a 10-digit mobile or daytime phone number.');
      return;
    }
    if (!tcpaConsent) {
      setFormError('Please check the consent box so our loan officer may contact you.');
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        goal,
        cityOrZip: cityOrZip.trim(),
        homeValue,
        downPaymentDollar,
        currentLoanBalance,
        creditTier,
        incomeSource,
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        tcpaConsent,
      };
      const response = await quoteService.submit(payload);
      addSubmittedLead({ payload, response });
      setConfirmation(response);
      showToast('Custom wholesale rate request submitted!', 'success');
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmation) {
    const matches = matchLoanPrograms({
      incomeSource,
      goal,
      creditTier,
      downPaymentPct: downPct,
      loanAmount:
        goal === 'refinance' ? currentLoanBalance : Math.max(0, homeValue - downPaymentDollar),
    });

    return (
      <div className="px-4 pt-4 pb-6 space-y-4">
        <Card className="p-5 space-y-4 text-center">
          <div className="mx-auto w-14 h-14 rounded-full bg-successSoft text-success flex items-center justify-center">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <div className="space-y-1">
            <Chip tone="success">Quote Request #{confirmation.referenceId}</Chip>
            <h1 className="font-serif text-2xl font-bold text-primary pt-1">
              We&apos;re Pricing 20+ Wholesale Lenders
            </h1>
            <p className="text-sm font-semibold text-accentBright">{confirmation.message}</p>
          </div>

          <div className="rounded-xl bg-tint p-3.5 text-left grid grid-cols-2 gap-3 text-xs">
            <div>
              <span className="block text-muted">Assigned Specialist</span>
              <span className="font-bold text-primary">
                {confirmation.assignedOfficerName}
              </span>
              <span className="block text-[10px] text-muted">
                NMLS #{confirmation.assignedOfficerNmls}
              </span>
            </div>
            <div>
              <span className="block text-muted">Sample Range</span>
              <span className="font-bold text-accentBright tabular-nums">
                {confirmation.estimatedRateRange}
              </span>
              <span className="block text-[10px] text-muted">{cityOrZip}</span>
            </div>
          </div>

          <div className="space-y-2 text-left">
            <p className="text-xs font-bold uppercase tracking-wider text-muted">
              Top Matched Programs for Your Profile
            </p>
            {matches.slice(0, 3).map((m) => (
              <button
                key={m.programId}
                type="button"
                onClick={() => navigate('program-detail', { programId: m.programId })}
                className="w-full rounded-xl border border-border bg-section p-3 text-left hover:bg-tint transition-colors"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-primary">{m.programName}</span>
                  <Chip tone="conforming">{m.badge}</Chip>
                </div>
                <p className="text-[11px] text-muted mt-1">{m.reason}</p>
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-2.5 pt-2">
            <Button variant="outline" onClick={() => navigate('my-loan')}>
              Track My Loan
            </Button>
            <Button variant="primary" onClick={() => navigate('home')}>
              Back to Home
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="px-4 pt-3 pb-6 space-y-4">
      {/* Header Framing */}
      <div className="space-y-1.5">
        <h1 className="font-serif text-[26px] font-bold text-primary leading-tight">
          Get Your Custom{' '}
          <span className="italic font-semibold text-accentBright">California Rate</span>
        </h1>
      </div>

      {/* Progress Bar */}
      <div className="space-y-1.5" aria-label={`Step ${step} of 4`}>
        <div className="flex justify-between text-[11px] font-bold text-muted">
          <span>Step {step} of 4</span>
          <span>{Math.round((step / 4) * 100)}% Complete</span>
        </div>
        <div className="h-2 w-full rounded-full bg-tint overflow-hidden">
          <div
            className="h-full bg-accent transition-all duration-300 rounded-full"
            style={{ width: `${(step / 4) * 100}%` }}
          />
        </div>
      </div>

      {/* Step Content Card */}
      <form onSubmit={handleSubmit}>
        <Card className="p-4 space-y-4">
          {step === 1 && (
            <div className="space-y-3">
              <div>
                <h2 className="font-serif text-lg font-bold text-primary">
                  What is your primary goal?
                </h2>
                <p className="text-xs text-muted">
                  We shop 20+ wholesale lenders tailored to your scenario.
                </p>
              </div>
              <div className="grid grid-cols-1 gap-2.5" role="radiogroup" aria-label="Loan goal">
                {GOALS.map((item) => {
                  const Icon = item.icon;
                  const active = goal === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setGoal(item.id)}
                      className={`min-h-[58px] p-3.5 rounded-xl border text-left flex items-center justify-between gap-3 transition-colors ${
                        active
                          ? 'bg-primary text-onPrimary border-primary shadow-card'
                          : 'bg-section text-ink border-border hover:bg-tint'
                      }`}
                    >
                      <div>
                        <span className="block text-sm font-bold">{item.label}</span>
                        <span
                          className={`block text-[11px] ${
                            active ? 'text-onPrimary/80' : 'text-muted'
                          }`}
                        >
                          {item.sub}
                        </span>
                      </div>
                      <Icon className="w-5 h-5 shrink-0" />
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div>
                <h2 className="font-serif text-lg font-bold text-primary">
                  {goal === 'refinance'
                    ? 'Current Loan & Home Value'
                    : goal === 'heloc'
                      ? 'Property Equity Snapshot'
                      : 'Property Price & Down Payment'}
                </h2>
                <p className="text-xs text-muted">
                  Estimates are fine—we refine exact figures together.
                </p>
              </div>

              <div>
                <label
                  htmlFor="quote-city"
                  className="block text-xs font-bold text-primary mb-1"
                >
                  California City or ZIP Code
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-accentBright absolute left-3 top-3.5" />
                  <input
                    id="quote-city"
                    type="text"
                    value={cityOrZip}
                    onChange={(e) => setCityOrZip(e.target.value)}
                    placeholder="e.g., Newport Beach, CA 92660"
                    className="w-full h-11 pl-9 pr-3 rounded-lg border border-border bg-tint text-sm text-ink focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="text-muted">
                    {goal === 'purchase' || goal === 'investment'
                      ? 'Estimated Purchase Price'
                      : 'Estimated Home Value'}
                  </span>
                  <span className="font-bold text-primary tabular-nums">
                    {formatCurrency(homeValue)}
                  </span>
                </div>
                <input
                  type="range"
                  min={250000}
                  max={3500000}
                  step={25000}
                  value={homeValue}
                  onChange={(e) => {
                    const nextVal = Number(e.target.value);
                    setHomeValue(nextVal);
                    setDownPaymentDollar(Math.round((nextVal * downPct) / 100));
                  }}
                  aria-label="Estimated home value"
                  className="w-full accent-accent"
                />
              </div>

              {goal === 'purchase' || goal === 'investment' ? (
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-muted">Down Payment Amount</span>
                    <span className="font-bold text-accentBright tabular-nums">
                      {formatCurrency(downPaymentDollar)} ({downPct}%)
                    </span>
                  </div>
                  <div className="grid grid-cols-4 gap-1.5">
                    {[3, 10, 20, 25].map((pct) => (
                      <button
                        key={pct}
                        type="button"
                        onClick={() => setDownPaymentDollar(Math.round((homeValue * pct) / 100))}
                        className={`min-h-[40px] rounded-lg border text-xs font-bold ${
                          downPct === pct
                            ? 'bg-accent text-onAccent border-accent'
                            : 'bg-tint text-primary border-border'
                        }`}
                      >
                        {pct}%
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1">
                    <span className="text-muted">
                      {goal === 'heloc'
                        ? 'Existing 1st Mortgage Balance'
                        : 'Current Loan Balance'}
                    </span>
                    <span className="font-bold text-primary tabular-nums">
                      {formatCurrency(currentLoanBalance)}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={100000}
                    max={Math.max(200000, homeValue)}
                    step={10000}
                    value={currentLoanBalance}
                    onChange={(e) => setCurrentLoanBalance(Number(e.target.value))}
                    aria-label="Current loan balance"
                    className="w-full accent-accent"
                  />
                </div>
              )}
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div>
                <h2 className="font-serif text-lg font-bold text-primary">
                  Credit Range &amp; Income Type
                </h2>
                <p className="text-xs text-muted">
                  Soft estimate only—never impacts your credit score.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label="Credit score range">
                {CREDIT_TIERS.map((tier) => {
                  const active = creditTier === tier.id;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setCreditTier(tier.id)}
                      className={`p-3 rounded-xl border text-left transition-colors ${
                        active
                          ? 'bg-primary text-onPrimary border-primary shadow-card'
                          : 'bg-section text-ink border-border hover:bg-tint'
                      }`}
                    >
                      <span className="block text-xs font-bold">{tier.label}</span>
                      <span
                        className={`block text-[10px] mt-0.5 ${
                          active ? 'text-onPrimary/80' : 'text-muted'
                        }`}
                      >
                        {tier.note}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="space-y-1.5">
                <span className="block text-xs font-bold text-primary">
                  How do you earn your income?
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {(
                    [
                      ['w2', 'W-2 Employee'],
                      ['self-employed', 'Self-Employed / 1099'],
                      ['investor', 'Investor (Rental)'],
                      ['retired', 'Retired / Assets'],
                    ] as [IncomeSource, string][]
                  ).map(([id, label]) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setIncomeSource(id)}
                      className={`min-h-[42px] px-3 py-2 rounded-xl border text-xs font-semibold text-left ${
                        incomeSource === id
                          ? 'bg-accentSoft border-accent text-warning font-bold'
                          : 'bg-section border-border text-ink hover:bg-tint'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-3.5">
              <div>
                <h2 className="font-serif text-lg font-bold text-primary">
                  Where Should We Send Your Quote?
                </h2>
                <p className="text-xs text-muted">
                  Direct from a licensed Save Financial officer—never sold to lead aggregators.
                </p>
              </div>

              <div>
                <label htmlFor="quote-name" className="block text-xs font-bold text-primary mb-1">
                  Full Name
                </label>
                <input
                  id="quote-name"
                  type="text"
                  required
                  placeholder="Alex Morgan"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full h-11 px-3 rounded-lg border border-border bg-tint text-sm text-ink focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label htmlFor="quote-email" className="block text-xs font-bold text-primary mb-1">
                  Email Address
                </label>
                <input
                  id="quote-email"
                  type="email"
                  required
                  placeholder="alex@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full h-11 px-3 rounded-lg border border-border bg-tint text-sm text-ink focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label htmlFor="quote-phone" className="block text-xs font-bold text-primary mb-1">
                  Mobile or Daytime Phone
                </label>
                <input
                  id="quote-phone"
                  type="tel"
                  required
                  placeholder="(949) 555-0142"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full h-11 px-3 rounded-lg border border-border bg-tint text-sm text-ink focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              {/* Required unchecked TCPA consent checkbox */}
              <label className="flex items-start gap-2.5 rounded-xl border border-border bg-section p-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={tcpaConsent}
                  onChange={(e) => setTcpaConsent(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-border accent-primary shrink-0"
                />
                <span className="text-[11px] text-muted leading-relaxed">
                  I agree that Save Financial (NMLS #377740) may call, text, or email me about
                  mortgage options at the number and email provided, including via automated
                  technology. Consent is not a condition of obtaining a loan. No credit pull and no
                  SSN required.
                </span>
              </label>
            </div>
          )}

          {formError && (
            <div
              role="alert"
              className="rounded-xl bg-dangerSoft text-danger px-3 py-2 text-xs font-semibold"
            >
              {formError}
            </div>
          )}

          {/* Step Navigation Buttons */}
          <div className="flex items-center gap-2.5 pt-1">
            {step > 1 && (
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setFormError('');
                  setStep((s) => Math.max(1, s - 1));
                }}
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </Button>
            )}

            {step < 4 ? (
              <Button type="button" variant="primary" fullWidth onClick={handleNext}>
                <span>Continue</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            ) : (
              <Button type="submit" variant="primary" fullWidth disabled={submitting}>
                <span>{submitting ? 'Pricing 20+ Lenders...' : 'Request My Rate Quote'}</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            )}
          </div>
        </Card>
      </form>
    </div>
  );
};

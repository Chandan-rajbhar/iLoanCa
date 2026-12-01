import React, { useMemo, useState } from 'react';
import { useAppState } from '../hooks/useAppState';
import { calculateMonthlyPI } from '../lib/finance';
import { formatCurrency } from '../lib/services';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';

type BankStatementAccountType = 'business' | 'personal';
type StatementPeriod = 12 | 24;

const MAX_DTI_RATIO = 0.45;
const ANNUAL_TAX_INSURANCE_RATIO = 0.0125;

/** Formats large dollar figures into compact K / M labels ($916K, $1.95M). */
function formatCompactCurrency(value: number): string {
  if (!Number.isFinite(value) || value <= 0) return '$0';
  if (value < 1000) return formatCurrency(value);
  const thousands = Math.round(value / 1000);
  if (thousands >= 1000) {
    return `$${(value / 1_000_000).toFixed(2)}M`;
  }
  return `$${thousands}K`;
}

interface SliderFieldProps {
  id: string;
  label: string;
  formattedValue: string;
  value: number;
  min: number;
  max: number;
  step: number;
  helperText?: string;
  onChange: (value: number) => void;
}

const SliderField: React.FC<SliderFieldProps> = ({
  id,
  label,
  formattedValue,
  value,
  min,
  max,
  step,
  helperText,
  onChange,
}) => (
  <div className="space-y-1.5">
    <div className="flex justify-between items-center text-xs gap-2">
      <label htmlFor={id} className="font-bold text-primary">
        {label}
      </label>
      <span className="font-bold text-primary tabular-nums shrink-0">{formattedValue}</span>
    </div>
    <input
      id={id}
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      className="w-full accent-accent"
    />
    {helperText && <p className="text-[11px] text-muted leading-snug">{helperText}</p>}
  </div>
);

interface SegmentedToggleProps<T extends string | number> {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
}

function SegmentedToggle<T extends string | number>({
  label,
  value,
  options,
  onChange,
}: SegmentedToggleProps<T>) {
  return (
    <div className="space-y-1.5">
      <span className="block text-xs font-bold text-primary">{label}</span>
      <div className="grid grid-cols-2 gap-1.5 bg-tint p-1 rounded-xl">
        {options.map((opt) => (
          <button
            key={String(opt.value)}
            type="button"
            aria-pressed={value === opt.value}
            onClick={() => onChange(opt.value)}
            className={`min-h-[38px] rounded-lg text-xs font-bold transition-colors ${value === opt.value
              ? 'bg-surface text-primary shadow-card'
              : 'text-muted hover:text-primary'
              }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export const CalculatorScreen: React.FC = () => {
  const { navigate } = useAppState();

  const [accountType, setAccountType] = useState<BankStatementAccountType>('business');
  const [monthlyDeposits, setMonthlyDeposits] = useState(30_000);
  const [expenseFactor, setExpenseFactor] = useState(50);
  const [statementPeriod, setStatementPeriod] = useState<StatementPeriod>(12);
  const [taxReturnYearly, setTaxReturnYearly] = useState(90_000);
  const [otherMonthlyDebt, setOtherMonthlyDebt] = useState(800);
  const [interestRate, setInterestRate] = useState(7.25);
  const [downPaymentPct, setDownPaymentPct] = useState(20);

  const calc = useMemo(() => {
    const qualifyingMonthlyIncome =
      accountType === 'business'
        ? monthlyDeposits * (1 - expenseFactor / 100)
        : monthlyDeposits;

    const taxReturnMonthly = taxReturnYearly / 12;
    const multiplier = taxReturnMonthly > 0 ? qualifyingMonthlyIncome / taxReturnMonthly : 0;

    const maxHousingPayment = Math.max(
      0,
      qualifyingMonthlyIncome * MAX_DTI_RATIO - otherMonthlyDebt
    );

    const ltv = Math.max(0.01, 1 - downPaymentPct / 100);
    const piPerLoanDollar = calculateMonthlyPI(1, interestRate, 30);
    const monthlyCostPerPriceDollar = ltv * piPerLoanDollar + ANNUAL_TAX_INSURANCE_RATIO / 12;

    const estimatedHomePrice =
      maxHousingPayment > 0 && monthlyCostPerPriceDollar > 0
        ? maxHousingPayment / monthlyCostPerPriceDollar
        : 0;
    const loanAmount = estimatedHomePrice * ltv;

    const maxBarValue = Math.max(monthlyDeposits, qualifyingMonthlyIncome, taxReturnMonthly, 1);

    const tipText =
      accountType === 'business' && expenseFactor > 30
        ? `Tip: a CPA letter showing a 30% expense ratio would raise counted income to ${formatCurrency(
          monthlyDeposits * 0.7
        )} a month.`
        : statementPeriod === 12
          ? '12 months helps when business is growing. Most of our bank statement borrowers use 12.'
          : '24 months helps smooth out seasonal revenue swings across two full years of deposits.';

    return {
      qualifyingMonthlyIncome,
      taxReturnMonthly,
      multiplier,
      maxHousingPayment,
      estimatedHomePrice,
      loanAmount,
      dtiUsedPct: Math.round(MAX_DTI_RATIO * 100),
      maxBarValue,
      tipText,
    };
  }, [
    accountType,
    monthlyDeposits,
    expenseFactor,
    statementPeriod,
    taxReturnYearly,
    otherMonthlyDebt,
    interestRate,
    downPaymentPct,
  ]);

  const comparisonBars = [
    {
      label: 'Average deposits',
      amount: monthlyDeposits,
      fillClass: 'bg-primary',
    },
    {
      label: 'Counted from bank statements',
      amount: calc.qualifyingMonthlyIncome,
      fillClass: 'bg-primary',
    },
    {
      label: 'Income on your tax return',
      amount: calc.taxReturnMonthly,
      fillClass: 'bg-accent',
    },
  ];

  const statTiles = [
    { label: 'Max housing payment', value: formatCurrency(calc.maxHousingPayment) },
    { label: 'Estimated home price', value: formatCompactCurrency(calc.estimatedHomePrice) },
    { label: 'Loan amount', value: formatCompactCurrency(calc.loanAmount) },
    { label: 'Debt-to-income used', value: `${calc.dtiUsedPct}%` },
  ];

  return (
    <div className="px-4 pt-3 pb-6 space-y-4">
      <h1 className="font-serif text-[26px] font-bold text-primary leading-tight">
        Self-Employed Income{' '}
        <span className="italic font-semibold text-accentBright">Calculator</span>
      </h1>

      {/* Qualifying Income Summary Card */}
      <Card className="p-4 space-y-4">
        <div className="space-y-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-muted block">
            QUALIFYING MONTHLY INCOME
          </span>
          <p className="font-serif text-3xl font-bold text-primary tabular-nums">
            {formatCurrency(calc.qualifyingMonthlyIncome)}
          </p>
          <p className="text-xs font-semibold text-success">
            {calc.taxReturnMonthly > 0
              ? `${calc.multiplier.toFixed(1)}× the monthly income on your tax return`
              : 'Compared against $0 monthly tax-return income'}
          </p>
        </div>

        {/* Deposit vs Tax Return Comparison Bars */}
        <div className="space-y-2.5">
          {comparisonBars.map((bar) => {
            const widthPct = Math.max(0, Math.min(100, (bar.amount / calc.maxBarValue) * 100));
            return (
              <div key={bar.label} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-semibold text-primary">{bar.label}</span>
                  <span className="font-bold text-primary tabular-nums">
                    {formatCurrency(bar.amount)}
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-tint overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-200 ${bar.fillClass}`}
                    style={{ width: `${widthPct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Purchasing Power Metrics */}
        <div className="grid grid-cols-2 gap-2">
          {statTiles.map((tile) => (
            <div
              key={tile.label}
              className="rounded-xl bg-tint p-3 border border-border space-y-0.5"
            >
              <span className="block text-[11px] font-medium text-muted">{tile.label}</span>
              <span className="block font-serif text-lg font-bold text-primary tabular-nums">
                {tile.value}
              </span>
            </div>
          ))}
        </div>

        {/* Guidance Tip */}
        <div className="rounded-xl bg-tint border border-border px-3 py-2.5 text-xs text-muted leading-relaxed">
          {calc.tipText}
        </div>

        {/* Actions */}
        <div className="flex flex-wrap gap-2">
          <Button
            variant="primary"
            size="sm"
            onClick={() => navigate('program-detail', { programId: 'bank-statement' })}
            className="flex-1 whitespace-nowrap"
          >
            See bank statement loan options
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate('quote')}
            className="shrink-0 whitespace-nowrap"
          >
            Get a rate quote
          </Button>
        </div>
      </Card>

      {/* Calculator Inputs Card */}
      <Card className="p-4 space-y-4">
        <SegmentedToggle
          label="Which bank statements?"
          value={accountType}
          options={[
            { value: 'business', label: 'Business account' },
            { value: 'personal', label: 'Personal account' },
          ]}
          onChange={setAccountType}
        />

        <SliderField
          id="calc-monthly-deposits"
          label="Average monthly deposits"
          formattedValue={formatCurrency(monthlyDeposits)}
          value={monthlyDeposits}
          min={5000}
          max={150000}
          step={1000}
          helperText="Leave out transfers between your own accounts, loans and refunds."
          onChange={setMonthlyDeposits}
        />

        {accountType === 'business' && (
          <SliderField
            id="calc-expense-factor"
            label="Expense factor"
            formattedValue={`${expenseFactor.toFixed(1)}%`}
            value={expenseFactor}
            min={10}
            max={75}
            step={0.5}
            helperText="Many lenders use 50% for a business account. A CPA letter showing lower real costs can bring it down."
            onChange={setExpenseFactor}
          />
        )}

        <SegmentedToggle
          label="Statement period"
          value={statementPeriod}
          options={[
            { value: 12, label: '12 months' },
            { value: 24, label: '24 months' },
          ]}
          onChange={setStatementPeriod}
        />

        <SliderField
          id="calc-tax-return-yearly"
          label="Net income on your last tax return (yearly)"
          formattedValue={formatCurrency(taxReturnYearly)}
          value={taxReturnYearly}
          min={0}
          max={500000}
          step={5000}
          helperText="For comparison only."
          onChange={setTaxReturnYearly}
        />

        <SliderField
          id="calc-other-debt"
          label="Other monthly debt payments"
          formattedValue={formatCurrency(otherMonthlyDebt)}
          value={otherMonthlyDebt}
          min={0}
          max={8000}
          step={50}
          helperText="Car loans, minimum card payments, student loans."
          onChange={setOtherMonthlyDebt}
        />

        <SliderField
          id="calc-interest-rate"
          label="Example interest rate"
          formattedValue={`${interestRate.toFixed(2)}%`}
          value={interestRate}
          min={4.5}
          max={10.5}
          step={0.125}
          helperText="Bank statement loans usually price above full-documentation loans."
          onChange={setInterestRate}
        />

        <SliderField
          id="calc-down-payment"
          label="Down payment"
          formattedValue={`${downPaymentPct.toFixed(1)}%`}
          value={downPaymentPct}
          min={5}
          max={50}
          step={0.5}
          onChange={setDownPaymentPct}
        />
      </Card>
    </div>
  );
};

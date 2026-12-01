import React, { useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  FileUp,
  Mail,
  MessageSquare,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { config } from '../../config';
import { loanOfficers } from '../../data/mockData';
import { useAppState } from '../../hooks/useAppState';
import { formatCurrency } from '../../lib/services';
import { calculateMortgagePayment } from '../../lib/finance';
import { Button } from '../ui/Button';
import { Chip } from '../ui/Chip';
import { BottomSheet } from './BottomSheet';

const CONSULT_DATES = ['Tomorrow', 'Thu, Dec 3', 'Fri, Dec 4', 'Mon, Dec 7'];
const CONSULT_SLOTS = ['9:30 AM PT', '11:00 AM PT', '1:30 PM PT', '3:45 PM PT'];

export const SheetManager: React.FC = () => {
  const { activeSheet, closeSheet, showToast, navigate, homeLoanAmount } = useAppState();

  // Consult booking local state
  const [selectedOfficerId, setSelectedOfficerId] = useState(loanOfficers[0].id);
  const [consultDate, setConsultDate] = useState(CONSULT_DATES[0]);
  const [consultSlot, setConsultSlot] = useState(CONSULT_SLOTS[1]);
  const [consultPhone, setConsultPhone] = useState('');

  // Competitor LE upload state
  const [competitorFileName, setCompetitorFileName] = useState('');
  const [competitorRate, setCompetitorRate] = useState('6.125');
  const [competitorLender, setCompetitorLender] = useState('');

  // Quick estimate state
  const [estPrice, setEstPrice] = useState(Math.round(homeLoanAmount / 0.8));
  const [estDownPct, setEstDownPct] = useState(20);
  const [estRate, setEstRate] = useState(6.25);

  if (!activeSheet) return null;

  if (activeSheet.type === 'loan-officer') {
    const officer = activeSheet.officer;
    return (
      <BottomSheet
        open
        onClose={closeSheet}
        title={officer.name}
        subtitle={`${officer.title} · NMLS #${officer.nmls}`}
        footer={
          <div className="grid grid-cols-2 gap-2.5">
            <a
              href={officer.phoneHref}
              className="min-h-[46px] rounded-lg bg-primary text-onPrimary font-semibold text-sm flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4" />
              <span>Call Now</span>
            </a>
            <Button
              variant="primary"
              onClick={() => {
                closeSheet();
                navigate('chat');
              }}
            >
              <MessageSquare className="w-4 h-4" />
              <span>Message</span>
            </Button>
          </div>
        }
      >
        <div className="space-y-4">
          <div className="flex items-center gap-3.5 rounded-2xl bg-tint p-3.5 border border-border">
            <div className="w-14 h-14 rounded-full bg-primary text-onPrimary font-serif font-bold text-lg flex items-center justify-center shrink-0">
              {officer.initials}
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5">
                <Chip tone="conforming">NMLS #{officer.nmls}</Chip>
                <Chip tone="success">{officer.responseTime}</Chip>
              </div>
              <p className="text-xs text-muted mt-1">{officer.office}</p>
            </div>
          </div>

          <p className="text-sm text-ink leading-relaxed">{officer.bio}</p>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-muted mb-2">
              Specialties
            </p>
            <div className="flex flex-wrap gap-1.5">
              {officer.specialties.map((spec) => (
                <Chip key={spec} tone="government">
                  {spec}
                </Chip>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <a
              href={officer.smsHref}
              className="min-h-[42px] rounded-xl border border-border bg-section px-3 flex items-center gap-2 font-semibold text-primary hover:bg-tint"
            >
              <MessageSquare className="w-4 h-4 text-accentBright" />
              <span>Text {officer.phoneDisplay}</span>
            </a>
            <a
              href={`mailto:${officer.email}`}
              className="min-h-[42px] rounded-xl border border-border bg-section px-3 flex items-center gap-2 font-semibold text-primary hover:bg-tint truncate"
            >
              <Mail className="w-4 h-4 text-primary shrink-0" />
              <span className="truncate">{officer.email}</span>
            </a>
          </div>
        </div>
      </BottomSheet>
    );
  }

  if (activeSheet.type === 'consult-booking') {
    const activeOfficer =
      loanOfficers.find((o) => o.id === selectedOfficerId) ??
      activeSheet.officer ??
      loanOfficers[0];

    return (
      <BottomSheet
        open
        onClose={closeSheet}
        title="Book a Free Broker Consult"
        subtitle="15-minute wholesale rate & structuring call"
        footer={
          <Button
            variant="primary"
            fullWidth
            onClick={() => {
              showToast(
                `Consult requested with ${activeOfficer.name} (${consultDate} at ${consultSlot})`,
                'success'
              );
              closeSheet();
            }}
          >
            <Calendar className="w-4 h-4" />
            <span>Confirm {consultDate} · {consultSlot}</span>
          </Button>
        }
      >
        <div className="space-y-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-muted mb-2">
              1. Select Loan Officer
            </p>
            <div className="grid grid-cols-2 gap-2">
              {loanOfficers.map((lo) => (
                <button
                  key={lo.id}
                  type="button"
                  onClick={() => setSelectedOfficerId(lo.id)}
                  className={`p-3 rounded-xl border text-left transition-colors ${
                    activeOfficer.id === lo.id
                      ? 'border-primary bg-primarySoft'
                      : 'border-border bg-surface hover:bg-tint'
                  }`}
                >
                  <span className="block text-sm font-bold text-primary">{lo.name}</span>
                  <span className="block text-[11px] text-muted">NMLS #{lo.nmls}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-muted mb-2">
              2. Choose Date
            </p>
            <div className="grid grid-cols-2 gap-2">
              {CONSULT_DATES.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setConsultDate(d)}
                  className={`min-h-[42px] px-3 rounded-xl border text-xs font-semibold ${
                    consultDate === d
                      ? 'bg-primary text-onPrimary border-primary'
                      : 'bg-section text-ink border-border hover:bg-tint'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-muted mb-2">
              3. Time Window (Pacific Time)
            </p>
            <div className="grid grid-cols-2 gap-2">
              {CONSULT_SLOTS.map((slot) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setConsultSlot(slot)}
                  className={`min-h-[42px] px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 ${
                    consultSlot === slot
                      ? 'bg-accent text-onAccent border-accent'
                      : 'bg-section text-ink border-border hover:bg-tint'
                  }`}
                >
                  <Clock className="w-3.5 h-3.5" />
                  <span>{slot}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label
              htmlFor="consult-phone-input"
              className="block text-xs font-bold uppercase tracking-wider text-muted mb-1.5"
            >
              Best Callback Number (Optional)
            </label>
            <input
              id="consult-phone-input"
              type="tel"
              placeholder="(949) 555-0199"
              value={consultPhone}
              onChange={(e) => setConsultPhone(e.target.value)}
              className="w-full h-11 px-3 rounded-lg border border-border bg-tint text-sm text-ink focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>
      </BottomSheet>
    );
  }

  if (activeSheet.type === 'competitor-le') {
    return (
      <BottomSheet
        open
        onClose={closeSheet}
        title="Upload Competitor Loan Estimate"
        subtitle="$500 Best Price Guarantee Challenge"
        footer={
          <Button
            variant="primary"
            fullWidth
            onClick={() => {
              showToast(
                'Competitor Loan Estimate submitted! Wholesale desk reviewing within 1 business day.',
                'success'
              );
              closeSheet();
            }}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Submit for Beat-It Review</span>
          </Button>
        }
      >
        <div className="space-y-4">
          <div className="rounded-xl bg-accentSoft border border-border p-3 text-xs text-ink leading-relaxed">
            Upload an initial Loan Estimate for a fixed-rate Conforming, FHA, or VA loan of{' '}
            <strong>$200,000+</strong>. Offers from FDIC-insured banks, credit unions, and
            builder-preferred lenders are excluded.
          </div>

          <label className="flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-primary/40 bg-tint p-5 text-center cursor-pointer hover:bg-primarySoft transition-colors">
            <FileUp className="w-7 h-7 text-primary" />
            <span className="text-sm font-bold text-primary">
              {competitorFileName || 'Tap to attach Competitor LE (PDF, JPG, PNG)'}
            </span>
            <span className="text-[11px] text-muted">Encrypted demo upload · Max 15 MB</span>
            <input
              type="file"
              accept=".pdf,image/jpeg,image/png"
              className="sr-only"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) setCompetitorFileName(file.name);
              }}
            />
          </label>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-muted mb-1">
                Competitor Lender
              </label>
              <input
                type="text"
                placeholder="e.g., Retail Mortgage Co."
                value={competitorLender}
                onChange={(e) => setCompetitorLender(e.target.value)}
                className="w-full h-11 px-3 rounded-lg border border-border bg-tint text-sm text-ink focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-muted mb-1">
                Quoted Rate (%)
              </label>
              <input
                type="number"
                step="0.125"
                value={competitorRate}
                onChange={(e) => setCompetitorRate(e.target.value)}
                className="w-full h-11 px-3 rounded-lg border border-border bg-tint text-sm font-bold text-primary tabular-nums focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>
        </div>
      </BottomSheet>
    );
  }

  if (activeSheet.type === 'guarantee-terms') {
    return (
      <BottomSheet
        open
        onClose={closeSheet}
        title="$500 Best Price Guarantee Terms"
        subtitle={`Save Financial · NMLS #${config.nmlsCompany}`}
        footer={
          <Button variant="secondary" fullWidth onClick={closeSheet}>
            Close Terms
          </Button>
        }
      >
        <div className="space-y-3 text-xs text-ink leading-relaxed">
          <p>
            <strong>1. Qualifying Loans:</strong> Fixed-rate Conventional Conforming, FHA, or VA
            mortgages with a loan amount of <strong>$200,000 or more</strong> on California
            residential properties.
          </p>
          <p>
            <strong>2. Exclusions:</strong> Written offers or Loan Estimates from FDIC-insured
            retail banks, credit unions, and builder-preferred affiliated lenders are excluded from
            this guarantee.
          </p>
          <p>
            <strong>3. Claim Steps:</strong> (a) Submit a competitor&apos;s initial Loan Estimate
            before locking with Save Financial so our wholesale desk can attempt to beat the rate
            and lender fees. (b) If we cannot beat it, lock with that lender and send us their
            locked Loan Estimate within <strong>1 business day</strong>. (c) After closing, send
            your signed Closing Disclosure (CD) and Promissory Note within{' '}
            <strong>10 business days of funding</strong> to receive a $500 check.
          </p>
        </div>
      </BottomSheet>
    );
  }

  // Quick estimate sheet
  const breakdown = calculateMortgagePayment({
    homePrice: estPrice,
    downPaymentDollar: Math.round((estPrice * estDownPct) / 100),
    annualRatePct: estRate,
    termYears: 30,
    propertyTaxPct: 1.1,
    homeInsuranceMonthly: 150,
  });

  return (
    <BottomSheet
      open
      onClose={closeSheet}
      title="Quick Payment Snapshot"
      subtitle="30-Yr Fixed · CA Prop 13 (1.1%) + $150/mo Insurance"
      footer={
        <div className="grid grid-cols-2 gap-2.5">
          <Button
            variant="outline"
            onClick={() => {
              closeSheet();
              navigate('calculator');
            }}
          >
            Full Calculators
          </Button>
          <Button
            variant="primary"
            onClick={() => {
              closeSheet();
              navigate('quote', { homeValue: estPrice });
            }}
          >
            Get Custom Rate
          </Button>
        </div>
      }
    >
      <div className="space-y-4">
        <div className="rounded-2xl bg-primary text-onPrimary p-4 flex items-center justify-between">
          <div>
            <span className="text-[11px] uppercase tracking-wider text-onPrimary/80 font-semibold">
              Estimated Total PITIA
            </span>
            <p className="font-serif text-3xl font-bold tabular-nums">
              {formatCurrency(breakdown.totalMonthly)}
              <span className="text-sm font-sans font-normal text-onPrimary/80"> /mo</span>
            </p>
          </div>
          <div className="text-right text-xs">
            <span className="block text-onPrimary/80">Loan Amount</span>
            <span className="font-bold tabular-nums">{formatCurrency(breakdown.loanAmount)}</span>
          </div>
        </div>

        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-xs font-semibold mb-1">
              <span className="text-muted">Home Price</span>
              <span className="text-primary tabular-nums">{formatCurrency(estPrice)}</span>
            </div>
            <input
              type="range"
              min={300000}
              max={3000000}
              step={25000}
              value={estPrice}
              onChange={(e) => setEstPrice(Number(e.target.value))}
              className="w-full accent-accent"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-muted mb-1">Down (%)</label>
              <input
                type="number"
                min={0}
                max={60}
                value={estDownPct}
                onChange={(e) => setEstDownPct(Number(e.target.value))}
                className="w-full h-11 px-3 rounded-lg border border-border bg-tint text-sm font-bold text-primary tabular-nums"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-muted mb-1">Rate (%)</label>
              <input
                type="number"
                step="0.125"
                value={estRate}
                onChange={(e) => setEstRate(Number(e.target.value))}
                className="w-full h-11 px-3 rounded-lg border border-border bg-tint text-sm font-bold text-primary tabular-nums"
              />
            </div>
          </div>

          <div className="rounded-xl bg-tint p-3 grid grid-cols-2 gap-2 text-xs">
            <div className="flex justify-between">
              <span className="text-muted">P&amp;I:</span>
              <span className="font-bold text-ink tabular-nums">
                {formatCurrency(breakdown.principalAndInterest)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">CA Tax:</span>
              <span className="font-bold text-ink tabular-nums">
                {formatCurrency(breakdown.propertyTaxMonthly)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Insurance:</span>
              <span className="font-bold text-ink tabular-nums">
                {formatCurrency(breakdown.homeInsuranceMonthly)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Est. PMI:</span>
              <span className="font-bold text-ink tabular-nums">
                {formatCurrency(breakdown.pmiMonthly)}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-success font-semibold">
          <CheckCircle2 className="w-4 h-4" />
          <span>No credit pull required to view custom wholesale options.</span>
        </div>
      </div>
    </BottomSheet>
  );
};


import React from 'react';
import {
  ArrowRight,
  Award,
  BadgeCheck,
  Building2,
  Calculator,
  ChevronRight,
  FileUp,
  FolderOpen,
  LayoutGrid,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
  Upload,
} from 'lucide-react';
import { config } from '../config';
import programsData from '../data/programs.json';
import reviewsData from '../data/reviews.json';
import { useAppState } from '../hooks/useAppState';
import { formatCurrency } from '../lib/services';
import { Button } from '../components/ui/Button';
import { Card, CategoryAccent } from '../components/ui/Card';
import { Chip } from '../components/ui/Chip';

const FEATURED_IDS = ['conventional', 'fha', 'va', 'dscr'];

export const HomeScreen: React.FC = () => {
  const { navigate, openSheet, homeLoanAmount, setHomeLoanAmount } = useAppState();

  const featuredPrograms = FEATURED_IDS.map((id) =>
    programsData.find((p) => p.id === id)
  ).filter((p): p is (typeof programsData)[number] => Boolean(p));

  const featuredReview = reviewsData[0];
  const sliderPct = Math.round(((homeLoanAmount - 250000) / (2500000 - 250000)) * 100);

  return (
    <div className="px-4 pt-3 pb-4 space-y-4">
      {/* Main Hero Card (matching reference illustration layout) */}
      <section className="relative overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-surface via-primarySoft/70 to-catJumboBg p-4 sm:p-5 shadow-card space-y-4">
        {/* Subtle decorative background waves */}
        <svg
          viewBox="0 0 400 180"
          className="pointer-events-none absolute inset-0 w-full h-full opacity-40"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0,130 C110,80 230,170 400,70 L400,180 L0,180 Z"
            fill="var(--cat-jumbo-bg)"
          />
          <path
            d="M220,0 C260,70 330,90 400,60 L400,0 Z"
            fill="var(--primary-soft)"
          />
        </svg>

        <div className="relative z-10 flex items-center justify-between gap-3">
          <div className="min-w-0 flex-1">
            <h1 className="text-[20px] sm:text-[26px] font-bold leading-[1.2] text-primary tracking-tight">
              Wholesale Mortgages for{' '}
              <span className="block text-accentBright">
                Self-Employed, Homeowners &amp; Investors
              </span>
            </h1>
          </div>

          {/* Vector House + Rising Growth Bars & Arrow Illustration */}
          <div className="shrink-0 w-[96px] sm:w-[138px]" aria-hidden="true">
            <svg viewBox="0 0 150 120" className="w-full h-auto drop-shadow-sm">
              {/* Rising bar columns behind/beside house */}
              <rect x="64" y="88" width="11" height="24" rx="2" fill="var(--cat-jumbo-strip)" opacity="0.22" />
              <rect x="79" y="76" width="11" height="36" rx="2" fill="var(--cat-jumbo-strip)" opacity="0.32" />
              <rect x="94" y="62" width="11" height="50" rx="2" fill="var(--cat-jumbo-strip)" opacity="0.45" />
              <rect x="109" y="46" width="11" height="66" rx="2" fill="var(--cat-jumbo-strip)" opacity="0.60" />

              {/* House body */}
              <polygon
                points="28,54 62,26 96,54 96,98 28,98"
                fill="var(--surface)"
                stroke="var(--cat-jumbo-strip)"
                strokeWidth="3.5"
                strokeLinejoin="round"
              />
              {/* Chimney */}
              <rect
                x="78"
                y="26"
                width="10"
                height="18"
                rx="1.5"
                fill="var(--cat-jumbo-strip)"
              />
              {/* Roof overhang */}
              <polyline
                points="18,58 62,21 106,58"
                fill="none"
                stroke="var(--cat-jumbo-strip)"
                strokeWidth="5.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* 4-pane window */}
              <rect
                x="51"
                y="56"
                width="22"
                height="22"
                rx="2"
                fill="var(--cat-jumbo-strip)"
                opacity="0.72"
              />
              <line x1="62" y1="56" x2="62" y2="78" stroke="var(--surface)" strokeWidth="2.5" />
              <line x1="51" y1="67" x2="73" y2="67" stroke="var(--surface)" strokeWidth="2.5" />

              {/* Sweeping upward arrow */}
              <path
                d="M18,104 C56,96 96,74 128,24"
                fill="none"
                stroke="var(--cat-jumbo-strip)"
                strokeWidth="6"
                strokeLinecap="round"
              />
              <polygon
                points="135,14 114,25 132,37"
                fill="var(--cat-jumbo-strip)"
              />
            </svg>
          </div>
        </div>

        {/* Inner White Action Panel */}
        <div className="relative z-10 rounded-xl border border-border bg-surface p-3.5 shadow-card grid grid-cols-1 sm:grid-cols-2 gap-3.5 items-center">
          {/* Target Loan Amount Slider */}
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
                Target Loan Amount
              </span>
              <span className="text-lg font-bold text-accentBright tabular-nums">
                {formatCurrency(homeLoanAmount)}
              </span>
            </div>
            <input
              type="range"
              min={250000}
              max={2500000}
              step={25000}
              value={homeLoanAmount}
              onChange={(e) => setHomeLoanAmount(Number(e.target.value))}
              aria-label="Target loan amount"
              style={{
                background: `linear-gradient(to right, var(--accent) 0%, var(--accent) ${sliderPct}%, var(--muted) ${sliderPct}%, var(--muted) 100%)`,
              }}
              className="w-full accent-accent h-1.5 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-[10px] font-medium text-muted">
              <span>$250k Conforming</span>
              <span>$1.28M High-Cost</span>
              <span>$2.5M+ Jumbo</span>
            </div>
          </div>

          {/* CTAs */}
          <div className="space-y-2">
            <Button
              variant="primary"
              size="md"
              fullWidth
              onClick={() => navigate('quote', { homeValue: Math.round(homeLoanAmount / 0.8) })}
            >
              <span>Get My Free Rate Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
            <a
              href={config.primaryPhoneHref}
              className="min-h-[44px] px-4 py-2 rounded-lg border-[1.5px] border-primary bg-surface text-primary hover:bg-primarySoft font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors"
            >
              <Phone className="w-4 h-4 text-accentBright" />
              <span>Call or Text {config.primaryPhoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Compact Trust Metrics Strip */}
      <section aria-label="Trust metrics">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          <div className="shrink-0 rounded-xl border border-border bg-surface px-3 py-2 flex items-center gap-2">
            <Star className="w-4 h-4 text-accent fill-current shrink-0" />
            <div>
              <span className="block text-xs font-bold text-primary">
                {config.trustStats.googleRating}★ Google
              </span>
              <span className="block text-[10px] text-muted">
                {config.trustStats.reviewCount} Reviews
              </span>
            </div>
          </div>
          <div className="shrink-0 rounded-xl border border-border bg-surface px-3 py-2 flex items-center gap-2">
            <BadgeCheck className="w-4 h-4 text-primary shrink-0" />
            <div>
              <span className="block text-xs font-bold text-primary">A+ BBB</span>
              <span className="block text-[10px] text-muted">Since {config.trustStats.foundedYear}</span>
            </div>
          </div>
          <div className="shrink-0 rounded-xl border border-border bg-surface px-3 py-2 flex items-center gap-2">
            <Building2 className="w-4 h-4 text-accentBright shrink-0" />
            <div>
              <span className="block text-xs font-bold text-primary">
                {config.trustStats.selfEmployedClosed}
              </span>
              <span className="block text-[10px] text-muted">Self-Employed</span>
            </div>
          </div>
          <div className="shrink-0 rounded-xl border border-border bg-surface px-3 py-2 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-primary shrink-0" />
            <div>
              <span className="block text-xs font-bold text-primary">
                {config.trustStats.countiesServed}
              </span>
              <span className="block text-[10px] text-muted">CA Counties</span>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Action Grid */}
      <section aria-label="Quick actions" className="space-y-2.5">
        <div className="grid grid-cols-2 gap-2.5">
          <Card onClick={() => navigate('programs')} className="p-3.5 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primarySoft text-primary flex items-center justify-center shrink-0">
              <LayoutGrid className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <span className="block text-[13px] font-bold text-primary leading-tight">
                Loan Programs
              </span>
              <span className="block text-[11px] text-muted mt-0.5 leading-tight">
                24 Wholesale Options
              </span>
            </div>
          </Card>

          <Card onClick={() => navigate('calculator')} className="p-3.5 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-accentSoft text-warning flex items-center justify-center shrink-0">
              <Calculator className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <span className="block text-[13px] font-bold text-primary leading-tight">
                Calculators
              </span>
              <span className="block text-[11px] text-muted mt-0.5 leading-tight">
                Payment &amp; DSCR
              </span>
            </div>
          </Card>

          <Card onClick={() => navigate('documents')} className="p-3.5 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-catVaBg text-catVaInk flex items-center justify-center shrink-0">
              <FileUp className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <span className="block text-[13px] font-bold text-primary leading-tight">
                Upload Docs
              </span>
              <span className="block text-[11px] text-muted mt-0.5 leading-tight">
                Encrypted Portal
              </span>
            </div>
          </Card>

          <Card onClick={() => navigate('my-loan')} className="p-3.5 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-catJumboBg text-catJumboInk flex items-center justify-center shrink-0">
              <FolderOpen className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <span className="block text-[13px] font-bold text-primary leading-tight">
                Track My Loan
              </span>
              <span className="block text-[11px] text-muted mt-0.5 leading-tight">
                ~21 Day Close
              </span>
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => navigate('program-matcher')}
            className="min-h-[42px] rounded-xl border border-border bg-surface px-2.5 text-xs font-bold text-primary flex items-center justify-center gap-1.5 active:scale-95 transition-transform"
          >
            <Sparkles className="w-3.5 h-3.5 text-accentBright shrink-0" />
            <span>Matcher</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('loan-limits')}
            className="min-h-[42px] rounded-xl border border-border bg-surface px-2.5 text-xs font-bold text-primary flex items-center justify-center gap-1.5 active:scale-95 transition-transform"
          >
            <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
            <span>CA Limits</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('rates')}
            className="min-h-[42px] rounded-xl border border-border bg-surface px-2.5 text-xs font-bold text-primary flex items-center justify-center gap-1.5 active:scale-95 transition-transform"
          >
            <TrendingUp className="w-3.5 h-3.5 text-success shrink-0" />
            <span>Rates</span>
          </button>
        </div>
      </section>

      {/* $500 Best Price Guarantee Banner */}
      <section className="rounded-2xl bg-accent text-onAccent p-4 shadow-card space-y-2.5">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-onAccent/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>$500 Best Price Guarantee</span>
        </div>

        <h2 className="text-lg font-bold leading-snug">
          Show us a lower locked offer. We beat it or send you $500.
        </h2>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => openSheet({ type: 'competitor-le' })}
            className="min-h-[40px] rounded-lg bg-surface text-ink px-3.5 py-1.5 text-xs font-bold inline-flex items-center gap-1.5"
          >
            <Upload className="w-3.5 h-3.5 text-accentBright" />
            <span>Upload Competitor LE</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('offers')}
            className="min-h-[40px] rounded-lg bg-onAccent/15 text-onAccent px-3 py-1.5 text-xs font-bold inline-flex items-center gap-1"
          >
            <span>Rules &amp; 1% Credit</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>

      {/* Featured Loan Programs */}
      <section className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-primary">Featured Loan Programs</h2>
          <button
            type="button"
            onClick={() => navigate('programs')}
            className="text-xs font-bold text-accentBright inline-flex items-center gap-0.5 min-h-[36px]"
          >
            <span>View all 24</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {featuredPrograms.map((prog) => {
            const accent = prog.categoryAccent as CategoryAccent;
            return (
              <Card
                key={prog.id}
                accentStrip={accent}
                onClick={() => navigate('program-detail', { programId: prog.id })}
                className="p-3.5 space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <Chip tone={accent}>{prog.code}</Chip>
                  <ChevronRight className="w-4 h-4 text-muted shrink-0" />
                </div>
                <h3 className="text-sm font-bold text-primary leading-snug">{prog.name}</h3>
                <div className="grid grid-cols-2 gap-2 rounded-xl bg-tint p-2.5 text-xs">
                  <div>
                    <span className="block text-[10px] font-medium text-muted">Min Down</span>
                    <span className="font-bold text-primary">{prog.minDownLabel}</span>
                  </div>
                  <div className="text-right">
                    <span className="block text-[10px] font-medium text-muted">Min Credit</span>
                    <span className="font-bold text-accentBright">
                      {prog.minCredit > 0 ? `${prog.minCredit} FICO` : 'No US FICO'}
                    </span>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Compact How It Works Card */}
      <section className="rounded-2xl bg-primary text-onPrimary p-4 shadow-card space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold">How It Works (~21 Days)</h2>
          <span className="text-[10px] font-bold uppercase tracking-wider text-accentBright">
            4 Steps
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {[
            { num: '01', title: 'Custom Rate' },
            { num: '02', title: 'Pre-Approval' },
            { num: '03', title: 'Shop & Lock' },
            { num: '04', title: 'Close ~21d' },
          ].map((step) => (
            <div
              key={step.num}
              className="rounded-xl bg-heroDeep/60 border border-onPrimary/10 px-3 py-2 flex items-center gap-2.5"
            >
              <span className="text-lg font-bold text-accentBright tabular-nums">{step.num}</span>
              <span className="text-xs font-bold text-onPrimary">{step.title}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Client Review Spotlight */}
      <section className="space-y-2">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-primary">Client Reviews</h2>
          <button
            type="button"
            onClick={() => navigate('reviews')}
            className="text-xs font-bold text-accentBright inline-flex items-center gap-0.5 min-h-[36px]"
          >
            <span>All 430+</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <Card className="p-3.5 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <div>
              <span className="block text-xs font-bold text-primary">{featuredReview.author}</span>
              <span className="block text-[10px] text-muted">
                {featuredReview.loanType} · {featuredReview.city}
              </span>
            </div>
            <div className="flex items-center gap-0.5 text-accent" aria-label="5 stars">
              {Array.from({ length: featuredReview.rating }).map((_, idx) => (
                <Star key={idx} className="w-3.5 h-3.5 fill-current" />
              ))}
            </div>
          </div>

          <p className="text-xs text-ink leading-relaxed">&ldquo;{featuredReview.quote}&rdquo;</p>

          <div className="flex items-center justify-between pt-1 border-t border-border text-[10px]">
            <span className="font-bold text-success inline-flex items-center gap-1">
              <Award className="w-3 h-3" />
              {featuredReview.savingsBadge}
            </span>
            <span className="text-muted">LO: {featuredReview.loanOfficer}</span>
          </div>
        </Card>
      </section>
    </div>
  );
};

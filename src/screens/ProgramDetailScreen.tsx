import React, { useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  CheckCircle2,
  ChevronDown,
  FileText,
  GitCompare,
  Users,
} from 'lucide-react';
import programsData from '../data/programs.json';
import { useAppState } from '../hooks/useAppState';
import { Button } from '../components/ui/Button';
import { Card, CategoryAccent } from '../components/ui/Card';
import { Chip } from '../components/ui/Chip';

export const ProgramDetailScreen: React.FC = () => {
  const {
    routeParams,
    navigate,
    savedPrograms,
    toggleSavedProgram,
    comparePrograms,
    toggleCompareProgram,
  } = useAppState();

  const program =
    programsData.find((p) => p.id === routeParams.programId) ?? programsData[0];
  const accent = program.categoryAccent as CategoryAccent;
  const isSaved = savedPrograms.includes(program.id);
  const isCompared = comparePrograms.includes(program.id);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  return (
    <div className="px-4 pt-3 pb-6 space-y-4">
      <Card accentStrip={accent} className="p-4 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <Chip tone={accent}>{program.code}</Chip>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => toggleCompareProgram(program.id)}
              className={`min-h-[36px] px-2.5 rounded-lg border text-xs font-bold inline-flex items-center gap-1 ${
                isCompared
                  ? 'bg-primary text-onPrimary border-primary'
                  : 'bg-section text-primary border-border'
              }`}
            >
              <GitCompare className="w-3.5 h-3.5" />
              <span>{isCompared ? 'Comparing' : 'Compare'}</span>
            </button>
            <button
              type="button"
              onClick={() => toggleSavedProgram(program.id)}
              aria-label={isSaved ? 'Remove bookmark' : 'Bookmark program'}
              className={`min-w-[36px] min-h-[36px] rounded-lg border flex items-center justify-center ${
                isSaved
                  ? 'bg-accentSoft text-warning border-accent'
                  : 'bg-section text-muted border-border'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>

        <h1 className="font-serif text-2xl font-bold text-primary leading-tight">
          {program.name}
        </h1>
        <p className="text-xs text-muted leading-relaxed">{program.summary}</p>

        <div className="grid grid-cols-2 gap-2.5 rounded-xl bg-tint p-3 text-xs">
          <div>
            <span className="block text-[10px] font-semibold text-muted">Minimum Credit</span>
            <span className="font-bold text-primary">
              {program.minCredit > 0 ? `${program.minCredit} FICO` : 'No U.S. FICO'}
            </span>
          </div>
          <div>
            <span className="block text-[10px] font-semibold text-muted">Min Down / LTV</span>
            <span className="font-bold text-accentBright">{program.minDownLabel}</span>
          </div>
          <div>
            <span className="block text-[10px] font-semibold text-muted">Loan Size Range</span>
            <span className="font-bold text-ink">{program.maxLoanLabel}</span>
          </div>
          <div>
            <span className="block text-[10px] font-semibold text-muted">Sample Range</span>
            <span className="font-bold text-primary">{program.rateRange}</span>
          </div>
        </div>
      </Card>

      {/* Who It Fits */}
      <Card className="p-4 space-y-2.5">
        <div className="flex items-center gap-2 text-primary">
          <Users className="w-4 h-4 text-accentBright" />
          <h2 className="text-sm font-bold">Who This Program Fits</h2>
        </div>
        <ul className="space-y-1.5">
          {program.whoItFits.map((item) => (
            <li key={item} className="flex items-start gap-2 text-xs text-ink">
              <CheckCircle2 className="w-3.5 h-3.5 text-success shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </Card>

      {/* Key Benefits */}
      <Card className="p-4 space-y-2.5">
        <h2 className="text-sm font-bold text-primary">Key Wholesale Benefits</h2>
        <ul className="space-y-1.5">
          {program.benefits.map((b) => (
            <li key={b} className="flex items-start gap-2 text-xs text-ink">
              <span className="w-1.5 h-1.5 rounded-full bg-accentBright shrink-0 mt-1.5" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      </Card>

      {/* Documents Needed */}
      <Card className="p-4 space-y-2.5">
        <div className="flex items-center gap-2 text-primary">
          <FileText className="w-4 h-4 text-primary" />
          <h2 className="text-sm font-bold">Typical Documents Needed</h2>
        </div>
        <ul className="space-y-1.5">
          {program.documents.map((doc) => (
            <li key={doc} className="text-xs text-muted flex items-start gap-2">
              <span className="font-bold text-primary">•</span>
              <span>{doc}</span>
            </li>
          ))}
        </ul>
      </Card>

      {/* Program FAQ */}
      {program.faqs.length > 0 && (
        <Card className="p-4 space-y-2">
          <h2 className="text-sm font-bold text-primary">Program FAQ</h2>
          <div className="divide-y divide-border">
            {program.faqs.map((faq, idx) => {
              const open = openFaqIdx === idx;
              return (
                <div key={faq.q} className="py-2 first:pt-0 last:pb-0">
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenFaqIdx(open ? null : idx)}
                    className="w-full flex items-center justify-between gap-2 text-left py-1.5 text-xs font-bold text-primary"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 transition-transform ${
                        open ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {open && (
                    <p className="text-xs text-muted leading-relaxed pt-1">{faq.a}</p>
                  )}
                </div>
              );
            })}
          </div>
        </Card>
      )}

      <div className="grid grid-cols-2 gap-2.5">
        <Button variant="outline" onClick={() => navigate('documents')}>
          Upload Docs
        </Button>
        <Button variant="primary" onClick={() => navigate('quote')}>
          <span>Get My Rate</span>
          <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
};

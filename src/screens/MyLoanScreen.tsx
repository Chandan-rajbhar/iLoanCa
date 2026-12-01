import React from 'react';
import {
  Award,
  CheckCircle2,
  ChevronRight,
  Clock,
  ExternalLink,
  FileCheck2,
  FileUp,
  PenTool,
  ShieldCheck,
} from 'lucide-react';
import { config } from '../config';
import { useAppState } from '../hooks/useAppState';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Chip } from '../components/ui/Chip';

const STEPS = [
  { num: 1, label: 'Get Your Rate', sub: '60-sec wholesale quote' },
  { num: 2, label: 'Pre-Approval', sub: 'Verified docs & credit' },
  { num: 3, label: 'Shop & Offer', sub: 'Lock & appraisal' },
  { num: 4, label: 'Close (~21 Days)', sub: 'Sign & fund' },
];

export const MyLoanScreen: React.FC = () => {
  const {
    loanStep,
    isOwnerRefiRescission,
    setIsOwnerRefiRescission,
    timeline,
    uploadedDocs,
    signedDisclosures,
    navigate,
  } = useAppState();

  const uploadedCount = Object.keys(uploadedDocs).length;
  const totalDocsTarget = 4;
  const estDaysToClose = Math.max(0, 21 - (loanStep - 1) * 6);
  const preApprovalUnlocked = loanStep >= 2;

  return (
    <div className="px-4 pt-3 pb-6 space-y-4">
      <h1 className="font-serif text-[26px] font-bold text-primary leading-tight">
        My Loan &amp;{' '}
        <span className="italic font-semibold text-accentBright">Closing Roadmap</span>
      </h1>

      {/* Navy 4-Step Dashboard Card */}
      <section className="rounded-2xl bg-primary text-onPrimary p-4 space-y-4 shadow-card">
        <div className="flex items-center justify-between gap-2">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-onPrimary/75">
              Current Stage
            </span>
            <p className="font-serif text-xl font-bold">
              0{loanStep}. {STEPS[loanStep - 1]?.label}
            </p>
          </div>
          <div className="rounded-xl bg-heroDeep/70 px-3 py-1.5 text-right border border-onPrimary/15">
            <span className="block text-[10px] text-onPrimary/75">Est. Days to Close</span>
            <span className="font-bold text-sm text-accentBright tabular-nums">
              {estDaysToClose === 0 ? 'Funded!' : `~${estDaysToClose} Days`}
            </span>
          </div>
        </div>

        {/* Stepper */}
        <ol className="grid grid-cols-4 gap-1.5" aria-label="Loan progress steps">
          {STEPS.map((s) => {
            const done = loanStep > s.num;
            const current = loanStep === s.num;
            return (
              <li
                key={s.num}
                aria-current={current ? 'step' : undefined}
                className={`rounded-xl p-2 border transition-colors ${
                  current
                    ? 'bg-accent text-onAccent border-accent'
                    : done
                      ? 'bg-heroDeep/80 text-onPrimary border-onPrimary/25'
                      : 'bg-heroDeep/30 text-onPrimary/60 border-onPrimary/10'
                }`}
              >
                <span className="block font-serif italic text-base font-bold leading-none">
                  0{s.num}
                </span>
                <span className="block text-[10px] font-bold mt-1 leading-tight">
                  {s.label}
                </span>
              </li>
            );
          })}
        </ol>

        {/* Next Action CTA */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <a
            href={config.applicationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] rounded-lg bg-accent hover:bg-accentHover text-onAccent font-bold text-xs px-4 flex items-center justify-center gap-1.5 shadow-sm"
          >
            <span>Start Full Application (1003)</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <Button
            variant="light"
            size="sm"
            onClick={() => navigate('documents')}
          >
            <FileUp className="w-4 h-4" />
            <span>Upload Docs ({uploadedCount}/{totalDocsTarget})</span>
          </Button>
        </div>
      </section>

      {/* Owner-Occupied Refinance 3-Day Rescission Notice */}
      <Card className="p-3.5 space-y-2">
        <label className="flex items-center justify-between gap-2 cursor-pointer">
          <div className="min-w-0">
            <span className="block text-xs font-bold text-primary">
              Owner-Occupied Refinance Mode
            </span>
          </div>
          <input
            type="checkbox"
            checked={isOwnerRefiRescission}
            onChange={(e) => setIsOwnerRefiRescission(e.target.checked)}
            className="h-4 w-4 accent-primary shrink-0"
          />
        </label>

        {isOwnerRefiRescission && (
          <div className="rounded-xl bg-accentSoft p-3 text-xs text-ink flex items-start gap-2">
            <Clock className="w-4 h-4 text-warning shrink-0 mt-0.5" />
            <div>
              <strong className="block text-warning">
                Federal 3-Day Right of Rescission Step
              </strong>
              After signing final closing documents on a primary-residence refinance, federal law
              provides a 3-business-day cooling-off period prior to loan funding.
            </div>
          </div>
        )}
      </Card>

      {/* Outstanding Tasks & Pre-Approval Card */}
      <section className="space-y-2.5">
        <h2 className="text-xs font-bold uppercase tracking-wider text-muted">
          Action Items &amp; Letters
        </h2>

        <Card onClick={() => navigate('documents')} className="p-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-primarySoft text-primary flex items-center justify-center shrink-0">
              <FileUp className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <span className="block text-sm font-bold text-primary">Document Checklist</span>
              <span className="block text-[11px] text-muted truncate">
                {uploadedCount} uploaded · Encrypted 256-bit portal
              </span>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-muted shrink-0" />
        </Card>

        <Card onClick={() => navigate('esign')} className="p-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-accentSoft text-warning flex items-center justify-center shrink-0">
              <PenTool className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <span className="block text-sm font-bold text-primary">E-Sign Disclosures</span>
              <span className="block text-[11px] text-muted truncate">
                {signedDisclosures.length} of 3 initial disclosures signed
              </span>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-muted shrink-0" />
        </Card>

        <Card
          onClick={() => navigate('pre-approval')}
          className="p-3.5 flex items-center justify-between gap-3"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-successSoft text-success flex items-center justify-center shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-sm font-bold text-primary">Pre-Approval Letter</span>
                <Chip tone={preApprovalUnlocked ? 'success' : 'neutral'}>
                  {preApprovalUnlocked ? 'Ready' : 'Step 2'}
                </Chip>
              </div>
              <span className="block text-[11px] text-muted truncate">
                Download PDF, share, or verify letter status
              </span>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-muted shrink-0" />
        </Card>
      </section>

      {/* Activity Timeline */}
      <Card className="p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-primary">Activity Timeline</h2>
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-success">
            <ShieldCheck className="w-3.5 h-3.5" />
            ~21-Day Pace
          </span>
        </div>
        <div className="space-y-3">
          {timeline.map((ev) => (
            <div key={ev.id} className="flex items-start gap-3">
              <div className="mt-0.5 shrink-0">
                {ev.completed ? (
                  <CheckCircle2 className="w-4 h-4 text-success" />
                ) : (
                  <FileCheck2 className="w-4 h-4 text-muted" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-xs font-bold ${
                      ev.completed ? 'text-primary' : 'text-muted'
                    }`}
                  >
                    {ev.title}
                  </span>
                  <span className="text-[10px] font-semibold text-muted shrink-0">
                    {ev.date}
                  </span>
                </div>
                <p className="text-[11px] text-muted mt-0.5">{ev.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

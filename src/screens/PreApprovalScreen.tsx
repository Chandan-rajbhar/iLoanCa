import React from 'react';
import { Award, CheckCircle2, Copy, Download, Share2, ShieldCheck } from 'lucide-react';
import { config } from '../config';
import { useAppState } from '../hooks/useAppState';
import { downloadPreApprovalPdf, PreApprovalLetterData } from '../lib/pdfGenerator';
import { formatCurrency } from '../lib/services';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Chip } from '../components/ui/Chip';

export const PreApprovalScreen: React.FC = () => {
  const { loanStep, profile, homeLoanAmount, showToast, setLoanStep } = useAppState();

  const maxPurchasePrice = Math.round(homeLoanAmount / 0.8);
  const letterData: PreApprovalLetterData = {
    borrowerName: profile.signedIn ? profile.name : 'California Homebuyer',
    maxPurchasePrice,
    maxLoanAmount: homeLoanAmount,
    downPaymentPct: 20,
    loanType: 'Conventional High-Balance 30-Yr Fixed',
    propertyLocation: 'Orange County / California Statewide',
    issueDate: 'Dec 1, 2026',
    expiryDate: 'Mar 1, 2027 (90 Days)',
    loanOfficerName: 'Mike Basti',
    loanOfficerNmls: '322904',
    letterId: 'SF-CA-2027-8841',
  };

  const handleShare = async () => {
    const shareText = `Save Financial Verified Pre-Approval (${letterData.letterId}) up to ${formatCurrency(
      letterData.maxPurchasePrice
    )} · NMLS #${config.nmlsCompany}`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Save Financial Pre-Approval Letter',
          text: shareText,
          url: window.location.href,
        });
        return;
      } catch {
        // Fallback to copy below
      }
    }
    try {
      await navigator.clipboard.writeText(shareText);
      showToast('Pre-Approval summary copied to share!', 'success');
    } catch {
      showToast('Share link ready: ' + letterData.letterId, 'info');
    }
  };

  const handleCopyLink = async () => {
    const url = `${window.location.origin}/#verify/${letterData.letterId}`;
    try {
      await navigator.clipboard.writeText(url);
      showToast('Verification link copied to clipboard', 'success');
    } catch {
      showToast('Letter ID: ' + letterData.letterId, 'info');
    }
  };

  return (
    <div className="px-4 pt-3 pb-6 space-y-4">
      <h1 className="font-serif text-[26px] font-bold text-primary leading-tight">
        Pre-Approval{' '}
        <span className="italic font-semibold text-accentBright">Letter</span>
      </h1>

      {loanStep < 2 ? (
        <Card className="p-5 space-y-3 text-center">
          <Award className="w-10 h-10 text-muted mx-auto" />
          <h2 className="font-serif text-xl font-bold text-primary">
            Unlocks After Step 2 (Pre-Approval)
          </h2>
          <p className="text-xs text-muted">
            Submit your 60-second quote and documents, or tap below to preview Step 2 in demo mode.
          </p>
          <Button variant="primary" fullWidth onClick={() => setLoanStep(2)}>
            Unlock Demo Pre-Approval Letter
          </Button>
        </Card>
      ) : (
        <>
          {/* Letter Card */}
          <Card accentStrip="conforming" className="p-4 space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <Chip tone="success">Verified Pre-Approval</Chip>
                <h2 className="font-serif text-xl font-bold text-primary mt-1.5">
                  {letterData.borrowerName}
                </h2>
                <span className="text-[11px] text-muted">
                  Ref: {letterData.letterId} · {letterData.loanType}
                </span>
              </div>
              <ShieldCheck className="w-7 h-7 text-success shrink-0" />
            </div>

            <div className="grid grid-cols-2 gap-3 rounded-xl bg-tint p-3.5 text-xs">
              <div>
                <span className="block text-[10px] font-semibold text-muted">
                  Max Purchase Price
                </span>
                <span className="font-serif text-xl font-bold text-primary tabular-nums">
                  {formatCurrency(letterData.maxPurchasePrice)}
                </span>
              </div>
              <div>
                <span className="block text-[10px] font-semibold text-muted">
                  Max Loan Amount
                </span>
                <span className="font-serif text-xl font-bold text-accentBright tabular-nums">
                  {formatCurrency(letterData.maxLoanAmount)}
                </span>
              </div>
              <div>
                <span className="block text-[10px] font-semibold text-muted">Issued</span>
                <span className="font-bold text-ink">{letterData.issueDate}</span>
              </div>
              <div>
                <span className="block text-[10px] font-semibold text-muted">Expires</span>
                <span className="font-bold text-ink">{letterData.expiryDate}</span>
              </div>
            </div>

            <div className="rounded-xl bg-primarySoft p-3 text-xs text-primary flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
              <p>
                <strong>Stronger than a Pre-Qualification:</strong> Credit, income, and asset
                reserves have been reviewed—giving California listing agents high confidence in a
                21-day close.
              </p>
            </div>

            <div className="space-y-2">
              <Button
                variant="primary"
                fullWidth
                onClick={() => {
                  downloadPreApprovalPdf(letterData);
                  showToast('Pre-Approval Letter PDF downloaded!', 'success');
                }}
              >
                <Download className="w-4 h-4" />
                <span>Download Official PDF</span>
              </Button>
              <div className="grid grid-cols-2 gap-2">
                <Button variant="outline" size="sm" onClick={handleShare}>
                  <Share2 className="w-4 h-4" />
                  <span>Share Letter</span>
                </Button>
                <Button variant="outline" size="sm" onClick={handleCopyLink}>
                  <Copy className="w-4 h-4" />
                  <span>Copy Link</span>
                </Button>
              </div>
            </div>
          </Card>
        </>
      )}
    </div>
  );
};

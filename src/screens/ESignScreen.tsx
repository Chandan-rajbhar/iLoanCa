import React, { useState } from 'react';
import { CheckCircle2, FileCheck, PenTool } from 'lucide-react';
import { useAppState } from '../hooks/useAppState';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Chip } from '../components/ui/Chip';
import { SignaturePad } from '../components/ui/SignaturePad';

const DISCLOSURES = [
  {
    id: 'disc-borrower-auth',
    title: 'Borrower Authorization & Soft-Credit Consent',
    summary:
      'Authorizes Save Financial (NMLS #377740) to verify income, assets, and soft-pull credit only when instructed.',
  },
  {
    id: 'disc-esign-consent',
    title: 'E-Sign Electronic Disclosures Agreement',
    summary:
      'Consent to receive Loan Estimates, Closing Disclosures, and California state notices electronically.',
  },
  {
    id: 'disc-ca-affiliated',
    title: 'California Fair Lending & Affiliated Business Notice',
    summary:
      'Acknowledgment of optional sister brokerage Portfolio Home Realty 1% closing-cost credit disclosure.',
  },
];

export const ESignScreen: React.FC = () => {
  const { signedDisclosures, signDisclosure, showToast, navigate } = useAppState();
  const [selectedId, setSelectedId] = useState(DISCLOSURES[1].id);
  const [hasInk, setHasInk] = useState(false);

  const selectedDoc = DISCLOSURES.find((d) => d.id === selectedId) ?? DISCLOSURES[0];
  const isAlreadySigned = signedDisclosures.includes(selectedDoc.id);

  return (
    <div className="px-4 pt-3 pb-6 space-y-4">
      <h1 className="font-serif text-[26px] font-bold text-primary leading-tight">
        E-Sign{' '}
        <span className="italic font-semibold text-accentBright">Disclosures</span>
      </h1>

      <div className="space-y-2.5">
        {DISCLOSURES.map((doc) => {
          const signed = signedDisclosures.includes(doc.id);
          const selected = selectedId === doc.id;
          return (
            <Card
              key={doc.id}
              onClick={() => setSelectedId(doc.id)}
              className={`p-3.5 space-y-1.5 ${
                selected ? 'border-primary ring-1 ring-primary' : ''
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-primary flex items-center gap-1.5">
                  <FileCheck className="w-4 h-4 text-primary shrink-0" />
                  {doc.title}
                </span>
                <Chip tone={signed ? 'success' : 'government'}>
                  {signed ? 'Signed' : 'Action Needed'}
                </Chip>
              </div>
              <p className="text-[11px] text-muted">{doc.summary}</p>
            </Card>
          );
        })}
      </div>

      <Card className="p-4 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-primary flex items-center gap-1.5">
            <PenTool className="w-4 h-4 text-accentBright" />
            <span>Signing: {selectedDoc.title}</span>
          </span>
        </div>

        {isAlreadySigned ? (
          <div className="rounded-xl bg-successSoft text-success p-4 flex items-center gap-2 text-xs font-bold">
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <span>This disclosure has been electronically signed and timestamped.</span>
          </div>
        ) : (
          <>
            <SignaturePad onSignedChange={setHasInk} />
            <Button
              variant="primary"
              fullWidth
              disabled={!hasInk}
              onClick={() => {
                if (!hasInk) {
                  showToast('Please draw your signature above first', 'warning');
                  return;
                }
                signDisclosure(selectedDoc.id);
              }}
            >
              Adopt Signature &amp; Sign Document
            </Button>
          </>
        )}
      </Card>

      <Button variant="outline" fullWidth onClick={() => navigate('my-loan')}>
        Return to My Loan Tracker
      </Button>
    </div>
  );
};

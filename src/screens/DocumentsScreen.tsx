import React, { useMemo, useState } from 'react';
import {
  Camera,
  CheckCircle2,
  ExternalLink,
  FileText,
  Lock,
  RefreshCw,
  Trash2,
  Upload,
} from 'lucide-react';
import checklistsData from '../data/checklists.json';
import { config } from '../config';
import { useAppState } from '../hooks/useAppState';
import { DocStatus, uploadService } from '../lib/services';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Chip } from '../components/ui/Chip';

type BorrowerType = 'w2' | 'self_employed' | 'refinance' | 'dscr';

const BORROWER_LABELS: { id: BorrowerType; label: string }[] = [
  { id: 'w2', label: 'W-2 Buyer' },
  { id: 'self_employed', label: 'Self-Employed' },
  { id: 'refinance', label: 'Refinance' },
  { id: 'dscr', label: 'DSCR Investor' },
];

const statusTone: Record<DocStatus, 'neutral' | 'conforming' | 'government' | 'success'> = {
  Missing: 'neutral',
  Uploaded: 'conforming',
  'In review': 'government',
  Accepted: 'success',
  'Needs attention': 'government',
};

export const DocumentsScreen: React.FC = () => {
  const {
    profile,
    updateProfile,
    uploadedDocs,
    upsertUploadedDoc,
    removeUploadedDoc,
    showToast,
  } = useAppState();

  const [progressMap, setProgressMap] = useState<Record<string, number>>({});
  const [dragOverId, setDragOverId] = useState<string | null>(null);

  const borrowerType = profile.borrowerType;

  const checklist = useMemo(() => {
    const specific = checklistsData[borrowerType] ?? [];
    return [...checklistsData.base, ...specific];
  }, [borrowerType]);

  const completedCount = checklist.filter((item) => Boolean(uploadedDocs[item.id])).length;
  const pct = checklist.length > 0 ? Math.round((completedCount / checklist.length) * 100) : 0;

  const processFile = async (docId: string, file: File) => {
    const error = uploadService.validateFile(file);
    if (error) {
      showToast(error, 'warning');
      return;
    }

    setProgressMap((prev) => ({ ...prev, [docId]: 10 }));
    const meta = await uploadService.uploadDocument(docId, file, (p) => {
      setProgressMap((prev) => ({ ...prev, [docId]: p }));
    });
    upsertUploadedDoc(meta);
    setProgressMap((prev) => {
      const next = { ...prev };
      delete next[docId];
      return next;
    });
    showToast(`${file.name} uploaded securely`, 'success');
  };

  return (
    <div className="px-4 pt-3 pb-6 space-y-4">
      <div className="space-y-1.5">
        <h1 className="font-serif text-[26px] font-bold text-primary leading-tight">
          Secure{' '}
          <span className="italic font-semibold text-accentBright">Document Upload</span>
        </h1>
        <div className="inline-flex items-center gap-1.5 rounded-full bg-successSoft text-success px-3 py-1 text-[11px] font-bold">
          <Lock className="w-3.5 h-3.5" />
          <span>256-Bit Encrypted · Secure Upload (Demo Mode — No Real Storage)</span>
        </div>
      </div>

      {/* External Full 1003 Application CTA */}
      <a
        href={config.applicationUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full min-h-[48px] rounded-xl bg-primary text-onPrimary px-4 py-3 text-sm font-bold flex items-center justify-between shadow-card hover:bg-heroDeep transition-colors"
      >
        <span>Start Full Online Application (1003)</span>
        <ExternalLink className="w-4 h-4 text-accentBright" />
      </a>

      {/* Borrower Type Selector */}
      <div className="space-y-1.5">
        <span className="block text-xs font-bold text-primary">
          Checklist Tailored By Borrower Type:
        </span>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
          {BORROWER_LABELS.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => updateProfile({ borrowerType: b.id })}
              className={`min-h-[40px] px-2.5 py-1.5 rounded-xl border text-xs font-semibold transition-colors ${
                borrowerType === b.id
                  ? 'bg-accent text-onAccent border-accent font-bold'
                  : 'bg-surface text-primary border-border hover:bg-tint'
              }`}
            >
              {b.label}
            </button>
          ))}
        </div>
      </div>

      {/* Overall Checklist Progress */}
      <Card className="p-3.5 space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="font-bold text-primary">
            Checklist Progress ({completedCount} of {checklist.length} items)
          </span>
          <span className="font-bold text-accentBright tabular-nums">{pct}%</span>
        </div>
        <div className="h-2.5 w-full rounded-full bg-tint overflow-hidden">
          <div
            className="h-full bg-success transition-all duration-300 rounded-full"
            style={{ width: `${pct}%` }}
          />
        </div>
      </Card>

      {/* Dynamic Checklist Items */}
      <div className="space-y-3">
        {checklist.map((item) => {
          const uploaded = uploadedDocs[item.id];
          const progress = progressMap[item.id];
          const status: DocStatus = uploaded?.status ?? 'Missing';

          return (
            <Card
              key={item.id}
              onDragOver={(e) => {
                e.preventDefault();
                setDragOverId(item.id);
              }}
              onDragLeave={() => setDragOverId(null)}
              onDrop={(e) => {
                e.preventDefault();
                setDragOverId(null);
                const file = e.dataTransfer.files?.[0];
                if (file) void processFile(item.id, file);
              }}
              className={`p-4 space-y-3 transition-colors ${
                dragOverId === item.id ? 'border-primary bg-primarySoft' : ''
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5 mb-1">
                    <Chip tone={statusTone[status]}>{status}</Chip>
                    <span className="text-[10px] font-semibold text-muted">
                      {item.requiredFor}
                    </span>
                  </div>
                  <h2 className="text-sm font-bold text-primary">{item.title}</h2>
                  <p className="text-xs text-muted mt-0.5 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>

              {typeof progress === 'number' && (
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] font-semibold text-primary">
                    <span>Encrypting &amp; uploading...</span>
                    <span>{progress}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-tint overflow-hidden">
                    <div
                      className="h-full bg-accent transition-all"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              )}

              {uploaded ? (
                <div className="rounded-xl bg-tint p-2.5 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <CheckCircle2 className="w-4 h-4 text-success shrink-0" />
                    <div className="min-w-0">
                      <span className="block text-xs font-bold text-ink truncate">
                        {uploaded.fileName}
                      </span>
                      <span className="block text-[10px] text-muted">
                        {(uploaded.fileSizeBytes / 1024).toFixed(0)} KB · {uploaded.uploadedAtLabel}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <label className="min-w-[36px] min-h-[36px] rounded-lg border border-border bg-surface hover:bg-primarySoft flex items-center justify-center text-primary cursor-pointer" title="Replace file">
                      <RefreshCw className="w-3.5 h-3.5" />
                      <input
                        type="file"
                        accept=".pdf,image/jpeg,image/png"
                        className="sr-only"
                        onChange={(e) => {
                          const f = e.target.files?.[0];
                          if (f) void processFile(item.id, f);
                        }}
                      />
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        removeUploadedDoc(item.id);
                        showToast('Document removed', 'info');
                      }}
                      aria-label={`Delete ${item.title}`}
                      className="min-w-[36px] min-h-[36px] rounded-lg border border-border bg-surface hover:bg-dangerSoft text-danger flex items-center justify-center"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <label className="min-h-[42px] rounded-xl border border-border bg-tint hover:bg-primarySoft px-3 flex items-center justify-center gap-1.5 text-xs font-bold text-primary cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    <span>PDF / Photo</span>
                    <input
                      type="file"
                      accept=".pdf,image/jpeg,image/png"
                      className="sr-only"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) void processFile(item.id, f);
                      }}
                    />
                  </label>
                  <label className="min-h-[42px] rounded-xl border border-border bg-tint hover:bg-primarySoft px-3 flex items-center justify-center gap-1.5 text-xs font-bold text-primary cursor-pointer">
                    <Camera className="w-3.5 h-3.5" />
                    <span>Take Photo</span>
                    <input
                      type="file"
                      accept="image/*"
                      capture="environment"
                      className="sr-only"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) void processFile(item.id, f);
                      }}
                    />
                  </label>
                </div>
              )}

              <p className="text-[10px] text-muted flex items-center gap-1">
                <FileText className="w-3 h-3" />
                <span>Accepted: {item.acceptedFormats} · Drag &amp; drop supported on desktop</span>
              </p>
            </Card>
          );
        })}
      </div>

      <Button variant="secondary" fullWidth onClick={() => showToast('All uploaded files synced to file!', 'success')}>
        Notify Loan Officer of Uploads
      </Button>
    </div>
  );
};

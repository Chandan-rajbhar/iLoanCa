import { sampleWholesaleRates, WholesaleRate } from '../data/mockData';
import { CreditTier, LoanGoal } from './eligibility';

export interface QuoteSubmissionPayload {
  goal: LoanGoal;
  cityOrZip: string;
  homeValue: number;
  downPaymentDollar: number;
  currentLoanBalance: number;
  creditTier: CreditTier;
  incomeSource: 'w2' | 'self-employed' | 'investor' | 'retired';
  fullName: string;
  email: string;
  phone: string;
  tcpaConsent: boolean;
}

export interface QuoteSubmissionResponse {
  referenceId: string;
  submittedAtIso: string;
  estimatedRateRange: string;
  assignedOfficerName: string;
  assignedOfficerNmls: string;
  message: string;
}

export const quoteService = {
  async submit(payload: QuoteSubmissionPayload): Promise<QuoteSubmissionResponse> {
    await new Promise((resolve) => setTimeout(resolve, 450));
    const refNum = `SF-${Math.floor(100000 + Math.random() * 900000)}`;
    const isRefiOrHeloc = payload.goal === 'refinance' || payload.goal === 'heloc';

    return {
      referenceId: refNum,
      submittedAtIso: new Date().toISOString(),
      estimatedRateRange:
        payload.creditTier === '740+' ? '5.875% – 6.250%' : '6.250% – 6.875%',
      assignedOfficerName: isRefiOrHeloc ? 'Ali Nakhjavani' : 'Mike Basti',
      assignedOfficerNmls: isRefiOrHeloc ? '323791' : '322904',
      message: 'A loan officer usually reaches out within the hour.',
    };
  },
};

export interface RatesSnapshot {
  lastUpdatedLabel: string;
  rates: WholesaleRate[];
}

export const ratesService = {
  async getTodaysRates(): Promise<RatesSnapshot> {
    await new Promise((resolve) => setTimeout(resolve, 180));
    return {
      lastUpdatedLabel: 'Updated today · 8:30 AM PT Wholesale Desk',
      rates: sampleWholesaleRates,
    };
  },
};

export type DocStatus = 'Missing' | 'Uploaded' | 'In review' | 'Accepted' | 'Needs attention';

export interface UploadedDocMeta {
  docId: string;
  fileName: string;
  fileSizeBytes: number;
  mimeType: string;
  uploadedAtLabel: string;
  status: DocStatus;
}

const ALLOWED_MIME = new Set(['application/pdf', 'image/jpeg', 'image/png', 'image/webp']);
const MAX_FILE_BYTES = 15 * 1024 * 1024; // 15 MB

export const uploadService = {
  validateFile(file: File): string | null {
    const ext = file.name.split('.').pop()?.toLowerCase() ?? '';
    const validExt = ['pdf', 'jpg', 'jpeg', 'png'].includes(ext);
    if (!ALLOWED_MIME.has(file.type) && !validExt) {
      return 'Only PDF, JPG, or PNG files are accepted.';
    }
    if (file.size > MAX_FILE_BYTES) {
      return 'File exceeds the 15 MB limit. Please compress or split pages.';
    }
    return null;
  },

  async uploadDocument(
    docId: string,
    file: File,
    onProgress: (pct: number) => void
  ): Promise<UploadedDocMeta> {
    const steps = [18, 45, 76, 100];
    for (const pct of steps) {
      await new Promise((resolve) => setTimeout(resolve, 160));
      onProgress(pct);
    }

    return {
      docId,
      fileName: file.name,
      fileSizeBytes: file.size,
      mimeType: file.type || 'application/pdf',
      uploadedAtLabel: 'Just now',
      status: 'Uploaded',
    };
  },
};

export interface OfficeStatus {
  isOpen: boolean;
  label: string;
  pacificTimeLabel: string;
}

export function getOfficeOpenStatus(now = new Date()): OfficeStatus {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Los_Angeles',
    weekday: 'short',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });

  const parts = formatter.formatToParts(now);
  const weekday = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
  const hour12 = Number(parts.find((p) => p.type === 'hour')?.value ?? 12);
  const dayPeriod = parts.find((p) => p.type === 'dayPeriod')?.value ?? 'AM';
  const hour24 =
    dayPeriod.toUpperCase() === 'PM'
      ? hour12 === 12
        ? 12
        : hour12 + 12
      : hour12 === 12
        ? 0
        : hour12;

  const isWeekendSun = weekday === 'Sun';
  const isSat = weekday === 'Sat';
  const isOpen = isWeekendSun
    ? false
    : isSat
      ? hour24 >= 10 && hour24 < 14
      : hour24 >= 9 && hour24 < 17;

  return {
    isOpen,
    label: isOpen ? 'Open Now (Pacific)' : 'Closed Now (Pacific)',
    pacificTimeLabel: formatter.format(now) + ' PT',
  };
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(Number.isFinite(amount) ? amount : 0);
}

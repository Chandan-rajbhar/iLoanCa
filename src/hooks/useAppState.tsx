/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
  ChatMessage,
  initialChatMessages,
  initialNotifications,
  initialTimeline,
  LoanOfficer,
  loanOfficers,
  NotificationItem,
  TimelineEvent,
} from '../data/mockData';
import { config } from '../config';
import { QuoteSubmissionPayload, QuoteSubmissionResponse, UploadedDocMeta } from '../lib/services';
import { LoanGoal } from '../lib/eligibility';

export type AppTheme = 'pacific' | 'coral' | 'lime' | 'mint' | 'lavender';

export type RouteId =
  | 'home'
  | 'programs'
  | 'program-detail'
  | 'program-compare'
  | 'program-matcher'
  | 'calculator'
  | 'my-loan'
  | 'documents'
  | 'esign'
  | 'pre-approval'
  | 'contact'
  | 'chat'
  | 'quote'
  | 'loan-limits'
  | 'offers'
  | 'rates'
  | 'learn'
  | 'reviews'
  | 'account'
  | 'notifications'
  | 'settings'
  | 'about';

export interface SavedScenario {
  id: string;
  title: string;
  calculatorType: string;
  summary: string;
  monthlyEstimate: string;
  createdAt: string;
}

export interface LeadRecord {
  payload: QuoteSubmissionPayload;
  response: QuoteSubmissionResponse;
}

export interface ToastMessage {
  id: string;
  text: string;
  tone?: 'info' | 'success' | 'warning';
}

export type ActiveSheet =
  | { type: 'loan-officer'; officer: LoanOfficer }
  | { type: 'consult-booking'; officer?: LoanOfficer }
  | { type: 'competitor-le' }
  | { type: 'guarantee-terms' }
  | { type: 'quick-estimate' }
  | null;

export interface RouteParams {
  programId?: string;
  quoteGoal?: LoanGoal;
  quoteCity?: string;
  homeValue?: number;
  learnTab?: 'Guides' | 'Insights' | 'Glossary' | 'FAQ' | 'Videos';
}

export interface UserProfile {
  signedIn: boolean;
  name: string;
  email: string;
  phone: string;
  borrowerType: 'w2' | 'self_employed' | 'refinance' | 'dscr';
}

interface AppStateContextValue {
  theme: AppTheme;
  setTheme: (theme: AppTheme) => void;

  route: RouteId;
  routeParams: RouteParams;
  isRouteTransitioning: boolean;
  navigate: (to: RouteId, params?: RouteParams) => void;
  goBack: () => void;
  canGoBack: boolean;
  isBottomNavHidden: boolean;

  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  activeSheet: ActiveSheet;
  openSheet: (sheet: Exclude<ActiveSheet, null>) => void;
  closeSheet: () => void;

  toasts: ToastMessage[];
  showToast: (text: string, tone?: ToastMessage['tone']) => void;
  dismissToast: (id: string) => void;

  appShellRef: React.RefObject<HTMLDivElement>;
  mainScrollRef: React.RefObject<HTMLDivElement>;

  // Loan & Interactive State
  homeLoanAmount: number;
  setHomeLoanAmount: (val: number) => void;
  savedPrograms: string[];
  toggleSavedProgram: (id: string) => void;
  comparePrograms: string[];
  toggleCompareProgram: (id: string) => void;
  savedScenarios: SavedScenario[];
  saveScenario: (scenario: Omit<SavedScenario, 'id' | 'createdAt'>) => void;
  removeScenario: (id: string) => void;
  submittedLeads: LeadRecord[];
  addSubmittedLead: (lead: LeadRecord) => void;

  // My Loan Tracker, Docs & E-Sign
  loanStep: number; // 1..4
  setLoanStep: (step: number) => void;
  isOwnerRefiRescission: boolean;
  setIsOwnerRefiRescission: (val: boolean) => void;
  timeline: TimelineEvent[];
  uploadedDocs: Record<string, UploadedDocMeta>;
  upsertUploadedDoc: (meta: UploadedDocMeta) => void;
  removeUploadedDoc: (docId: string) => void;
  signedDisclosures: string[];
  signDisclosure: (id: string) => void;

  // Communications
  notifications: NotificationItem[];
  unreadNotificationCount: number;
  markAllNotificationsRead: () => void;
  markNotificationRead: (id: string) => void;
  chatMessages: ChatMessage[];
  sendChatMessage: (text: string, attachmentName?: string) => void;
  isAdvisorTyping: boolean;

  // Auth & Settings
  profile: UserProfile;
  updateProfile: (patch: Partial<UserProfile>) => void;
  rateAlertEnabled: boolean;
  setRateAlertEnabled: (v: boolean) => void;
  pushNotificationsEnabled: boolean;
  setPushNotificationsEnabled: (v: boolean) => void;
  resetDemoData: () => void;
}

const THEME_STORAGE_KEY = 'iloanca_theme';

const STACK_ROUTES: Set<RouteId> = new Set([
  'quote',
  'program-detail',
  'program-compare',
  'program-matcher',
  'documents',
  'esign',
  'pre-approval',
  'chat',
]);

const AppStateContext = createContext<AppStateContextValue | null>(null);

export const AppStateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<AppTheme>(() => {
    const stored = localStorage.getItem(THEME_STORAGE_KEY) as AppTheme | null;
    return stored && ['pacific', 'coral', 'lime', 'mint', 'lavender'].includes(stored)
      ? stored
      : config.defaultTheme;
  });

  const [history, setHistory] = useState<{ route: RouteId; params: RouteParams }[]>([
    { route: 'home', params: {} },
  ]);
  const [isRouteTransitioning, setIsRouteTransitioning] = useState(false);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeSheet, setActiveSheet] = useState<ActiveSheet>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const appShellRef = useRef<HTMLDivElement>(null);
  const mainScrollRef = useRef<HTMLDivElement>(null);

  const [homeLoanAmount, setHomeLoanAmount] = useState(750_000);
  const [savedPrograms, setSavedPrograms] = useState<string[]>(['conventional', 'bank-statement']);
  const [comparePrograms, setComparePrograms] = useState<string[]>([
    'conventional',
    'fha',
    'bank-statement',
  ]);
  const [savedScenarios, setSavedScenarios] = useState<SavedScenario[]>([
    {
      id: 'scn-init-1',
      title: 'Orange County Primary · 20% Down',
      calculatorType: 'Mortgage Payment',
      summary: '$1,150,000 home · 6.250% · 30-Yr Fixed',
      monthlyEstimate: '$6,869/mo',
      createdAt: 'Saved today',
    },
  ]);
  const [submittedLeads, setSubmittedLeads] = useState<LeadRecord[]>([]);

  const [loanStep, setLoanStep] = useState(2);
  const [isOwnerRefiRescission, setIsOwnerRefiRescission] = useState(false);
  const [timeline, setTimeline] = useState<TimelineEvent[]>(initialTimeline);

  const [uploadedDocs, setUploadedDocs] = useState<Record<string, UploadedDocMeta>>({
    'gov-id': {
      docId: 'gov-id',
      fileName: 'CA_Drivers_License_Scan.pdf',
      fileSizeBytes: 1_240_000,
      mimeType: 'application/pdf',
      uploadedAtLabel: 'Yesterday',
      status: 'Accepted',
    },
  });
  const [signedDisclosures, setSignedDisclosures] = useState<string[]>(['disc-borrower-auth']);

  const [notifications, setNotifications] = useState<NotificationItem[]>(initialNotifications);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(initialChatMessages);
  const [isAdvisorTyping, setIsAdvisorTyping] = useState(false);

  const [profile, setProfile] = useState<UserProfile>({
    signedIn: true,
    name: 'California Homebuyer',
    email: 'borrower@example.com',
    phone: '(949) 555-0142',
    borrowerType: 'self_employed',
  });

  const [rateAlertEnabled, setRateAlertEnabled] = useState(false);
  const [pushNotificationsEnabled, setPushNotificationsEnabled] = useState(true);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  const setTheme = useCallback((next: AppTheme) => {
    setThemeState(next);
  }, []);

  const showToast = useCallback((text: string, tone: ToastMessage['tone'] = 'info') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-2), { id, text, tone }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3400);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const currentEntry = history[history.length - 1];
  const route = currentEntry.route;
  const routeParams = currentEntry.params;

  const navigate = useCallback((to: RouteId, params: RouteParams = {}) => {
    setDrawerOpen(false);
    setActiveSheet(null);
    setIsRouteTransitioning(true);
    setTimeout(() => setIsRouteTransitioning(false), 260);

    setHistory((prev) => {
      const top = prev[prev.length - 1];
      if (top.route === to && JSON.stringify(top.params) === JSON.stringify(params)) {
        return prev;
      }
      const rootTabs: RouteId[] = ['home', 'programs', 'calculator', 'my-loan', 'account'];
      if (to === 'home') {
        return [{ route: 'home', params: {} }];
      }
      if (rootTabs.includes(to) && !STACK_ROUTES.has(top.route)) {
        return [{ route: 'home', params: {} }, { route: to, params }];
      }
      return [...prev, { route: to, params }];
    });

    requestAnimationFrame(() => {
      mainScrollRef.current?.scrollTo({ top: 0, behavior: 'auto' });
    });
  }, []);

  const goBack = useCallback(() => {
    setDrawerOpen(false);
    setActiveSheet(null);
    setHistory((prev) => (prev.length > 1 ? prev.slice(0, -1) : prev));
    requestAnimationFrame(() => {
      mainScrollRef.current?.scrollTo({ top: 0, behavior: 'auto' });
    });
  }, []);

  const openSheet = useCallback((sheet: Exclude<ActiveSheet, null>) => {
    setDrawerOpen(false);
    setActiveSheet(sheet);
  }, []);

  const closeSheet = useCallback(() => {
    setActiveSheet(null);
  }, []);

  const toggleSavedProgram = useCallback(
    (id: string) => {
      setSavedPrograms((prev) => {
        const exists = prev.includes(id);
        showToast(
          exists ? 'Removed from saved programs' : 'Saved program to My Account',
          exists ? 'info' : 'success'
        );
        return exists ? prev.filter((item) => item !== id) : [...prev, id];
      });
    },
    [showToast]
  );

  const toggleCompareProgram = useCallback(
    (id: string) => {
      setComparePrograms((prev) => {
        if (prev.includes(id)) {
          return prev.filter((item) => item !== id);
        }
        if (prev.length >= 3) {
          showToast('Compare up to 3 loan programs at once', 'warning');
          return prev;
        }
        showToast('Added to side-by-side compare', 'success');
        return [...prev, id];
      });
    },
    [showToast]
  );

  const saveScenario = useCallback(
    (scenario: Omit<SavedScenario, 'id' | 'createdAt'>) => {
      const next: SavedScenario = {
        ...scenario,
        id: `scn-${Date.now()}`,
        createdAt: 'Just now',
      };
      setSavedScenarios((prev) => [next, ...prev]);
      showToast('Scenario saved to your account', 'success');
    },
    [showToast]
  );

  const removeScenario = useCallback((id: string) => {
    setSavedScenarios((prev) => prev.filter((s) => s.id !== id));
  }, []);

  const addSubmittedLead = useCallback((lead: LeadRecord) => {
    setSubmittedLeads((prev) => [lead, ...prev]);
    setLoanStep((prev) => Math.max(prev, 2));
  }, []);

  const upsertUploadedDoc = useCallback((meta: UploadedDocMeta) => {
    setUploadedDocs((prev) => ({ ...prev, [meta.docId]: meta }));
  }, []);

  const removeUploadedDoc = useCallback((docId: string) => {
    setUploadedDocs((prev) => {
      const copy = { ...prev };
      delete copy[docId];
      return copy;
    });
  }, []);

  const signDisclosure = useCallback(
    (id: string) => {
      setSignedDisclosures((prev) => (prev.includes(id) ? prev : [...prev, id]));
      showToast('Disclosure electronically signed', 'success');
    },
    [showToast]
  );

  const handleSetLoanStep = useCallback((step: number) => {
    const clamped = Math.max(1, Math.min(4, step));
    setLoanStep(clamped);
    setTimeline((prev) =>
      prev.map((item, idx) => ({
        ...item,
        completed: idx <= clamped,
      }))
    );
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
    showToast('All notifications marked read', 'info');
  }, [showToast]);

  const markNotificationRead = useCallback((id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, unread: false } : n)));
  }, []);

  const sendChatMessage = useCallback((text: string, attachmentName?: string) => {
    const trimmed = text.trim();
    if (!trimmed && !attachmentName) return;

    const nowLabel = new Date().toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
    });

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      authorName: 'You',
      text: trimmed || `Attached ${attachmentName}`,
      timestamp: nowLabel,
      attachmentName,
    };

    setChatMessages((prev) => [...prev, userMsg]);
    setIsAdvisorTyping(true);

    setTimeout(() => {
      const officer = loanOfficers[0];
      const lower = trimmed.toLowerCase();
      let reply = `Thanks for reaching out! I'm reviewing that right now across our 20+ wholesale lenders. Call or text ${config.primaryPhoneDisplay} anytime, or tap "Get My Free Rate Quote" for an exact lock matrix.`;
      if (lower.includes('dscr') || lower.includes('rent')) {
        reply =
          'For DSCR investment loans, we qualify off Gross Monthly Rent ÷ PITIA (starting at 1.0x, or 0.75x on specialty tiers) with zero personal tax returns and LLC vesting allowed.';
      } else if (lower.includes('heloc') || lower.includes('equity')) {
        reply =
          'Our standalone HELOC goes up to 90% CLTV without disturbing your existing low-rate first mortgage—usually closes in 7–14 days.';
      } else if (lower.includes('bank') || lower.includes('self')) {
        reply =
          'Our 12- and 24-month Bank Statement loans allow 10% down up to $3M+ using business deposit cashflow instead of Schedule C write-offs.';
      }

      const advisorReply: ChatMessage = {
        id: `msg-rep-${Date.now()}`,
        sender: 'advisor',
        authorName: `${officer.name} · NMLS #${officer.nmls}`,
        text: reply,
        timestamp: new Date().toLocaleTimeString('en-US', {
          hour: 'numeric',
          minute: '2-digit',
        }),
      };
      setChatMessages((prev) => [...prev, advisorReply]);
      setIsAdvisorTyping(false);
    }, 850);
  }, []);

  const updateProfile = useCallback((patch: Partial<UserProfile>) => {
    setProfile((prev) => ({ ...prev, ...patch }));
  }, []);

  const resetDemoData = useCallback(() => {
    setThemeState(config.defaultTheme);
    setLoanStep(2);
    setIsOwnerRefiRescission(false);
    setTimeline(initialTimeline);
    setNotifications(initialNotifications);
    setChatMessages(initialChatMessages);
    setSubmittedLeads([]);
    setSignedDisclosures(['disc-borrower-auth']);
    showToast('Demo state reset to defaults', 'info');
  }, [showToast]);

  const unreadNotificationCount = useMemo(
    () => notifications.filter((n) => n.unread).length,
    [notifications]
  );

  const isBottomNavHidden = STACK_ROUTES.has(route) || activeSheet !== null;

  const value: AppStateContextValue = {
    theme,
    setTheme,
    route,
    routeParams,
    isRouteTransitioning,
    navigate,
    goBack,
    canGoBack: history.length > 1,
    isBottomNavHidden,
    drawerOpen,
    setDrawerOpen,
    activeSheet,
    openSheet,
    closeSheet,
    toasts,
    showToast,
    dismissToast,
    appShellRef,
    mainScrollRef,
    homeLoanAmount,
    setHomeLoanAmount,
    savedPrograms,
    toggleSavedProgram,
    comparePrograms,
    toggleCompareProgram,
    savedScenarios,
    saveScenario,
    removeScenario,
    submittedLeads,
    addSubmittedLead,
    loanStep,
    setLoanStep: handleSetLoanStep,
    isOwnerRefiRescission,
    setIsOwnerRefiRescission,
    timeline,
    uploadedDocs,
    upsertUploadedDoc,
    removeUploadedDoc,
    signedDisclosures,
    signDisclosure,
    notifications,
    unreadNotificationCount,
    markAllNotificationsRead,
    markNotificationRead,
    chatMessages,
    sendChatMessage,
    isAdvisorTyping,
    profile,
    updateProfile,
    rateAlertEnabled,
    setRateAlertEnabled,
    pushNotificationsEnabled,
    setPushNotificationsEnabled,
    resetDemoData,
  };

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
};

export function useAppState(): AppStateContextValue {
  const ctx = useContext(AppStateContext);
  if (!ctx) {
    throw new Error('useAppState must be used inside AppStateProvider');
  }
  return ctx;
}

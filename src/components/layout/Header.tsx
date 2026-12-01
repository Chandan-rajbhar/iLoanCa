import React from 'react';
import { ArrowLeft, Bell, MessageSquare } from 'lucide-react';
import saveFinancialLogo from '../../assets/save-financial-logo.webp';
import { config } from '../../config';
import { RouteId, useAppState } from '../../hooks/useAppState';

const ROUTE_TITLES: Partial<Record<RouteId, string>> = {
  quote: 'Get Your Custom Rate',
  'program-detail': 'Program Details',
  'program-compare': 'Compare Programs',
  'program-matcher': 'Program Matcher',
  documents: 'Document Upload',
  esign: 'E-Sign Disclosures',
  'pre-approval': 'Pre-Approval Letter',
  contact: 'Loan Officers & Offices',
  chat: 'Advisor Chat',
  'loan-limits': 'CA Loan Limits',
  offers: '$500 Guarantee & Credit',
  rates: "Today's Wholesale Rates",
  learn: 'Learning Center',
  reviews: 'Client Reviews',
  account: 'Account & Tools',
  notifications: 'Notifications',
  settings: 'Settings & Theme',
  about: 'About & Disclosures',
};

export const Header: React.FC = () => {
  const {
    route,
    canGoBack,
    goBack,
    navigate,
    unreadNotificationCount,
    isRouteTransitioning,
  } = useAppState();

  const isInnerRoute =
    canGoBack &&
    !['home', 'programs', 'calculator', 'my-loan', 'account'].includes(route);

  const pageTitle = ROUTE_TITLES[route];

  return (
    <header className="relative z-30 shrink-0 border-b border-border bg-surface">
      {/* Thin transition progress bar */}
      <div
        className={`absolute top-0 left-0 h-[2px] bg-accent transition-all duration-300 ${
          isRouteTransitioning ? 'w-4/5 opacity-100' : 'w-full opacity-0'
        }`}
        aria-hidden="true"
      />

      <div className="h-14 px-3.5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          {isInnerRoute && (
            <button
              type="button"
              onClick={goBack}
              aria-label="Go back"
              className="min-w-[40px] min-h-[40px] rounded-full hover:bg-tint flex items-center justify-center text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          )}

          {isInnerRoute && pageTitle ? (
            <div className="min-w-0">
              <span className="block text-[15px] font-bold text-primary truncate">
                {pageTitle}
              </span>
              <span className="block text-[10px] font-medium text-muted truncate">
                {config.appName} · NMLS #{config.nmlsCompany}
              </span>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => navigate('home')}
              className="flex items-center gap-2 min-w-0 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg py-0.5"
              aria-label="Go to Save Financial Home"
            >
              <img
                src={saveFinancialLogo}
                alt={config.appName}
                width={94}
                height={28}
                className="h-7 w-auto object-contain shrink-0"
              />
              <span className="h-5 w-px bg-border shrink-0" aria-hidden="true" />
              <span className="text-[11px] font-semibold text-primary truncate">
                {config.tagline}
              </span>
            </button>
          )}
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => navigate('chat')}
            aria-label="Open advisor chat"
            className="min-w-[40px] min-h-[40px] rounded-full hover:bg-tint flex items-center justify-center text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <MessageSquare className="w-[18px] h-[18px]" />
          </button>

          <button
            type="button"
            onClick={() => navigate('notifications')}
            aria-label={`Notifications (${unreadNotificationCount} unread)`}
            className="relative min-w-[40px] min-h-[40px] rounded-full hover:bg-tint flex items-center justify-center text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <Bell className="w-[18px] h-[18px]" />
            {unreadNotificationCount > 0 && (
              <span
                className="absolute top-2 right-2 w-2 h-2 rounded-full bg-accent ring-2 ring-surface"
                aria-hidden="true"
              />
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

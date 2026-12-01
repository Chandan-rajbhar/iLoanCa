import React from 'react';
import { Calculator, FolderOpen, Home, LayoutGrid, User } from 'lucide-react';
import { RouteId, useAppState } from '../../hooks/useAppState';

interface TabItem {
  id: RouteId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

const TABS: TabItem[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'programs', label: 'Programs', icon: LayoutGrid },
  { id: 'calculator', label: 'Calculator', icon: Calculator },
  { id: 'my-loan', label: 'My Loan', icon: FolderOpen },
  { id: 'account', label: 'Account', icon: User },
];

export const BottomNav: React.FC = () => {
  const { route, navigate, isBottomNavHidden, activeSheet, uploadedDocs } = useAppState();

  if (isBottomNavHidden && activeSheet === null) {
    return null;
  }

  const docsCount = Object.keys(uploadedDocs).length;
  const pendingBadge = docsCount < 3 ? 2 : 0;

  return (
    <nav
      aria-label="Primary navigation"
      style={{ paddingBottom: 'max(10px, env(safe-area-inset-bottom))' }}
      className={`relative shrink-0 z-40 border-t border-border bg-surface/98 backdrop-blur-md transition-opacity duration-200 ${
        isBottomNavHidden ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="mx-auto max-w-xl px-1 pt-1.5 grid grid-cols-5 items-center">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = route === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => navigate(tab.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative min-h-[48px] flex flex-col items-center justify-center rounded-xl px-1 py-1 transition-colors active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                isActive
                  ? 'text-primary font-bold'
                  : 'text-muted hover:text-primary font-medium'
              }`}
            >
              <div
                className={`relative px-3 py-1 rounded-full transition-colors ${
                  isActive ? 'bg-primarySoft' : ''
                }`}
              >
                <Icon className="w-[19px] h-[19px]" />
                {tab.id === 'my-loan' && pendingBadge > 0 && (
                  <span className="absolute -top-0.5 right-0.5 min-w-[14px] h-[14px] rounded-full bg-accent text-onAccent text-[9px] font-bold flex items-center justify-center px-1">
                    {pendingBadge}
                  </span>
                )}
              </div>
              <span className="text-[10px] leading-tight mt-0.5 truncate max-w-full">
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

import React, { Suspense, lazy } from 'react';
import { AppShell } from './components/layout/AppShell';
import { BottomNav } from './components/layout/BottomNav';
import { Header } from './components/layout/Header';
import { SheetManager } from './components/sheets/SheetManager';
import { ToastHost } from './components/ui/ToastHost';
import { AppStateProvider, RouteId, useAppState } from './hooks/useAppState';
import { HomeScreen } from './screens/HomeScreen';

// Route-level code splitting for secondary routes
const ProgramsScreen = lazy(() =>
  import('./screens/ProgramsScreen').then((m) => ({ default: m.ProgramsScreen }))
);
const ProgramDetailScreen = lazy(() =>
  import('./screens/ProgramDetailScreen').then((m) => ({ default: m.ProgramDetailScreen }))
);
const ProgramCompareScreen = lazy(() =>
  import('./screens/ProgramCompareScreen').then((m) => ({ default: m.ProgramCompareScreen }))
);
const ProgramMatcherScreen = lazy(() =>
  import('./screens/ProgramMatcherScreen').then((m) => ({ default: m.ProgramMatcherScreen }))
);
const CalculatorScreen = lazy(() =>
  import('./screens/CalculatorScreen').then((m) => ({ default: m.CalculatorScreen }))
);
const QuoteScreen = lazy(() =>
  import('./screens/QuoteScreen').then((m) => ({ default: m.QuoteScreen }))
);
const MyLoanScreen = lazy(() =>
  import('./screens/MyLoanScreen').then((m) => ({ default: m.MyLoanScreen }))
);
const DocumentsScreen = lazy(() =>
  import('./screens/DocumentsScreen').then((m) => ({ default: m.DocumentsScreen }))
);
const ESignScreen = lazy(() =>
  import('./screens/ESignScreen').then((m) => ({ default: m.ESignScreen }))
);
const PreApprovalScreen = lazy(() =>
  import('./screens/PreApprovalScreen').then((m) => ({ default: m.PreApprovalScreen }))
);
const ContactScreen = lazy(() =>
  import('./screens/ContactScreen').then((m) => ({ default: m.ContactScreen }))
);
const ChatScreen = lazy(() =>
  import('./screens/ChatScreen').then((m) => ({ default: m.ChatScreen }))
);
const LoanLimitsScreen = lazy(() =>
  import('./screens/LoanLimitsScreen').then((m) => ({ default: m.LoanLimitsScreen }))
);
const OffersScreen = lazy(() =>
  import('./screens/OffersScreen').then((m) => ({ default: m.OffersScreen }))
);
const RatesScreen = lazy(() =>
  import('./screens/RatesScreen').then((m) => ({ default: m.RatesScreen }))
);
const LearnScreen = lazy(() =>
  import('./screens/LearnScreen').then((m) => ({ default: m.LearnScreen }))
);
const ReviewsScreen = lazy(() =>
  import('./screens/ReviewsScreen').then((m) => ({ default: m.ReviewsScreen }))
);
const AccountScreen = lazy(() =>
  import('./screens/AccountScreen').then((m) => ({ default: m.AccountScreen }))
);
const NotificationsScreen = lazy(() =>
  import('./screens/NotificationsScreen').then((m) => ({ default: m.NotificationsScreen }))
);
const SettingsScreen = lazy(() =>
  import('./screens/SettingsScreen').then((m) => ({ default: m.SettingsScreen }))
);
const AboutLegalScreen = lazy(() =>
  import('./screens/AboutLegalScreen').then((m) => ({ default: m.AboutLegalScreen }))
);

function renderRoute(route: RouteId): React.ReactNode {
  switch (route) {
    case 'home':
      return <HomeScreen />;
    case 'programs':
      return <ProgramsScreen />;
    case 'program-detail':
      return <ProgramDetailScreen />;
    case 'program-compare':
      return <ProgramCompareScreen />;
    case 'program-matcher':
      return <ProgramMatcherScreen />;
    case 'calculator':
      return <CalculatorScreen />;
    case 'quote':
      return <QuoteScreen />;
    case 'my-loan':
      return <MyLoanScreen />;
    case 'documents':
      return <DocumentsScreen />;
    case 'esign':
      return <ESignScreen />;
    case 'pre-approval':
      return <PreApprovalScreen />;
    case 'contact':
      return <ContactScreen />;
    case 'chat':
      return <ChatScreen />;
    case 'loan-limits':
      return <LoanLimitsScreen />;
    case 'offers':
      return <OffersScreen />;
    case 'rates':
      return <RatesScreen />;
    case 'learn':
      return <LearnScreen />;
    case 'reviews':
      return <ReviewsScreen />;
    case 'account':
      return <AccountScreen />;
    case 'notifications':
      return <NotificationsScreen />;
    case 'settings':
      return <SettingsScreen />;
    case 'about':
      return <AboutLegalScreen />;
  }
}

const ScreenRouterContent: React.FC = () => {
  const { route, mainScrollRef } = useAppState();

  return (
    <AppShell>
      <Header />
      <main
        ref={mainScrollRef}
        className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden bg-bg"
      >
        <div
          key={route}
          className={`animate-route-in mx-auto max-w-5xl w-full ${route === 'chat' ? 'h-full' : ''}`}
        >
          <Suspense
            fallback={
              <div className="p-6 text-center text-xs font-semibold text-muted">
                Loading Save Financial...
              </div>
            }
          >
            {renderRoute(route)}
          </Suspense>
        </div>
      </main>
      <BottomNav />
      <SheetManager />
      <ToastHost />
    </AppShell>
  );
};

export const App: React.FC = () => {
  return (
    <AppStateProvider>
      <ScreenRouterContent />
    </AppStateProvider>
  );
};

export default App;

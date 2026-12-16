import { Suspense, lazy, useEffect, useState } from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Layout } from './components/Layout';
import { AuthProvider } from './context/AuthContext';
import { HomeDashboard } from './pages/HomeDashboard';
import { Language, PageId } from './types';

const WelcomeIntroScreen = lazy(() =>
  import('./components/WelcomeIntroScreen').then((m) => ({ default: m.WelcomeIntroScreen }))
);
const AuthModal = lazy(() =>
  import('./components/AuthModal').then((m) => ({ default: m.AuthModal }))
);
const ServicesPage = lazy(() =>
  import('./pages/ServicesPage').then((m) => ({ default: m.ServicesPage }))
);
const DistrictsPage = lazy(() =>
  import('./pages/DistrictsPage').then((m) => ({ default: m.DistrictsPage }))
);
const ScholarshipsPage = lazy(() =>
  import('./pages/ScholarshipsPage').then((m) => ({ default: m.ScholarshipsPage }))
);
const ExamsPage = lazy(() =>
  import('./pages/ExamsPage').then((m) => ({ default: m.ExamsPage }))
);
const StatusDirectoryPage = lazy(() =>
  import('./pages/StatusDirectoryPage').then((m) => ({ default: m.StatusDirectoryPage }))
);
const RejectionHelpPage = lazy(() =>
  import('./pages/RejectionHelpPage').then((m) => ({ default: m.RejectionHelpPage }))
);
const NotificationsPage = lazy(() =>
  import('./pages/NotificationsPage').then((m) => ({ default: m.NotificationsPage }))
);
const HelpCenterPage = lazy(() =>
  import('./pages/HelpCenterPage').then((m) => ({ default: m.HelpCenterPage }))
);
const UserDashboardPage = lazy(() =>
  import('./pages/UserDashboardPage').then((m) => ({ default: m.UserDashboardPage }))
);
const LegalAboutPage = lazy(() =>
  import('./pages/LegalAboutPage').then((m) => ({ default: m.LegalAboutPage }))
);
const GovernmentAssistantWidget = lazy(() =>
  import('./components/GovernmentAssistantWidget').then((m) => ({
    default: m.GovernmentAssistantWidget,
  }))
);

const VALID_PAGES: PageId[] = [
  'home',
  'services',
  'districts',
  'scholarships',
  'exams',
  'status',
  'rejections',
  'notifications',
  'help',
  'dashboard',
  'about',
  'privacy',
  'terms',
];

function parseHashRoute(): { page: PageId; targetId: string | null } {
  const raw = window.location.hash.replace(/^#/, '');
  if (!raw) return { page: 'home', targetId: null };
  const [pagePart, idPart] = raw.split('/');
  const page = VALID_PAGES.includes(pagePart as PageId) ? (pagePart as PageId) : 'home';
  return { page, targetId: idPart || null };
}

function PageLoadingFallback({ lang }: { lang: Language }) {
  return (
    <div
      className="flex min-h-[320px] items-center justify-center rounded-2xl border border-slate-200 bg-white/80 p-8"
      role="status"
      aria-live="polite"
    >
      <div className="flex flex-col items-center gap-3 text-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#0891B2] border-t-transparent" />
        <p className="text-xs font-medium text-slate-600">
          {lang === 'kn' ? 'ಲೋಡ್ ಆಗುತ್ತಿದೆ...' : 'Loading portal section...'}
        </p>
      </div>
    </div>
  );
}

function WelcomeLoadingFallback() {
  return (
    <div
      className="min-h-screen bg-[#0A192F] flex items-center justify-center"
      role="status"
      aria-live="polite"
    >
      <div className="h-9 w-9 animate-spin rounded-full border-2 border-[#06B6D4] border-t-transparent" />
    </div>
  );
}

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const stored = localStorage.getItem('rejectfix_lang');
      return stored === 'kn' ? 'kn' : 'en';
    } catch {
      return 'en';
    }
  });

  const initialRoute = parseHashRoute();
  const [activePage, setActivePage] = useState<PageId>(initialRoute.page);
  const [highlightId, setHighlightId] = useState<string | null>(initialRoute.targetId);
  const [showWelcome, setShowWelcome] = useState<boolean>(() => {
    try {
      return localStorage.getItem('arjimitra_welcome_seen') !== '1';
    } catch {
      return true;
    }
  });
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'register'>('login');

  useEffect(() => {
    try {
      localStorage.setItem('rejectfix_lang', lang);
    } catch {
      // Ignore storage failures
    }
    document.documentElement.lang = lang === 'kn' ? 'kn' : 'en';
  }, [lang]);

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHashRoute();
      setActivePage(parsed.page);
      setHighlightId(parsed.targetId);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (page: PageId, targetId?: string | null) => {
    const cleanId = targetId ?? null;
    setActivePage(page);
    setHighlightId(cleanId);
    if (page === 'home') {
      window.location.hash = '';
    } else if (cleanId) {
      window.location.hash = `${page}/${cleanId}`;
    } else {
      window.location.hash = page;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleLang = () => {
    setLang((prev) => (prev === 'en' ? 'kn' : 'en'));
  };

  const handleOpenAuth = (mode: 'login' | 'register') => {
    setAuthModalMode(mode);
    setAuthModalOpen(true);
  };

  const handleCompleteWelcome = (target: 'home' | 'services') => {
    try {
      localStorage.setItem('arjimitra_welcome_seen', '1');
    } catch {
      // Ignore storage quota errors
    }
    setShowWelcome(false);
    handleNavigate(target);
  };

  const handleReplayWelcome = () => {
    setShowWelcome(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (activePage) {
      case 'home':
        return (
          <HomeDashboard
            lang={lang}
            onNavigate={handleNavigate}
            onOpenAuth={handleOpenAuth}
          />
        );
      case 'services':
        return (
          <ServicesPage
            lang={lang}
            highlightId={highlightId}
            onSelectService={(id) => handleNavigate('services', id)}
            onOpenAuth={handleOpenAuth}
          />
        );
      case 'districts':
        return <DistrictsPage lang={lang} highlightId={highlightId} />;
      case 'scholarships':
        return (
          <ScholarshipsPage
            lang={lang}
            highlightId={highlightId}
            onSelectScholarship={(id) => handleNavigate('scholarships', id)}
            onNavigate={handleNavigate}
          />
        );
      case 'exams':
        return (
          <ExamsPage
            lang={lang}
            highlightId={highlightId}
            onSelectExam={(id) => handleNavigate('exams', id)}
            onNavigate={handleNavigate}
          />
        );
      case 'status':
        return <StatusDirectoryPage lang={lang} />;
      case 'rejections':
        return (
          <RejectionHelpPage
            lang={lang}
            highlightId={highlightId}
            onNavigate={handleNavigate}
          />
        );
      case 'notifications':
        return <NotificationsPage lang={lang} />;
      case 'help':
        return <HelpCenterPage lang={lang} />;
      case 'dashboard':
        return (
          <UserDashboardPage
            lang={lang}
            onNavigate={handleNavigate}
            onOpenAuth={handleOpenAuth}
            onReplayWelcome={handleReplayWelcome}
          />
        );
      case 'about':
        return (
          <LegalAboutPage
            lang={lang}
            mode="about"
            onNavigate={handleNavigate}
            onReplayWelcome={handleReplayWelcome}
          />
        );
      case 'privacy':
        return (
          <LegalAboutPage
            lang={lang}
            mode="privacy"
            onNavigate={handleNavigate}
            onReplayWelcome={handleReplayWelcome}
          />
        );
      case 'terms':
        return (
          <LegalAboutPage
            lang={lang}
            mode="terms"
            onNavigate={handleNavigate}
            onReplayWelcome={handleReplayWelcome}
          />
        );
      default:
        return (
          <HomeDashboard
            lang={lang}
            onNavigate={handleNavigate}
            onOpenAuth={handleOpenAuth}
          />
        );
    }
  };

  return (
    <ErrorBoundary>
      <AuthProvider currentLang={lang} onSyncLang={setLang}>
        {showWelcome ? (
          <Suspense fallback={<WelcomeLoadingFallback />}>
            <WelcomeIntroScreen
              lang={lang}
              onToggleLang={handleToggleLang}
              onGetStarted={() => handleCompleteWelcome('home')}
              onExploreServices={() => handleCompleteWelcome('services')}
            />
          </Suspense>
        ) : (
          <Layout
            lang={lang}
            onToggleLang={handleToggleLang}
            activePage={activePage}
            onNavigate={(page, targetId) => handleNavigate(page, targetId)}
            onOpenAuth={handleOpenAuth}
          >
            <Suspense fallback={<PageLoadingFallback lang={lang} />}>
              {renderPage()}
            </Suspense>
          </Layout>
        )}
        {!showWelcome && (
          <Suspense fallback={null}>
            <GovernmentAssistantWidget
              lang={lang}
              onNavigate={(page, targetId) => handleNavigate(page, targetId)}
              hidden={authModalOpen}
            />
          </Suspense>
        )}
        {authModalOpen && (
          <Suspense fallback={null}>
            <AuthModal
              isOpen={authModalOpen}
              initialMode={authModalMode}
              lang={lang}
              onClose={() => setAuthModalOpen(false)}
              onSuccess={() => handleNavigate('dashboard')}
              onOpenLegal={(legalPage) => {
                setAuthModalOpen(false);
                setShowWelcome(false);
                handleNavigate(legalPage);
              }}
            />
          </Suspense>
        )}
      </AuthProvider>
    </ErrorBoundary>
  );
}

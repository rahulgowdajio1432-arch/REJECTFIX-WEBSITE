import { useEffect, useState } from 'react';
import { AuthModal } from './components/AuthModal';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Layout } from './components/Layout';
import { WelcomeIntroScreen } from './components/WelcomeIntroScreen';
import { AuthProvider } from './context/AuthContext';
import { DistrictsPage } from './pages/DistrictsPage';
import { ExamsPage } from './pages/ExamsPage';
import { HelpCenterPage } from './pages/HelpCenterPage';
import { HomeDashboard } from './pages/HomeDashboard';
import { LegalAboutPage } from './pages/LegalAboutPage';
import { NotificationsPage } from './pages/NotificationsPage';
import { RejectionHelpPage } from './pages/RejectionHelpPage';
import { ScholarshipsPage } from './pages/ScholarshipsPage';
import { ServicesPage } from './pages/ServicesPage';
import { StatusDirectoryPage } from './pages/StatusDirectoryPage';
import { UserDashboardPage } from './pages/UserDashboardPage';
import { Language, PageId } from './types';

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
          />
        );
      case 'exams':
        return (
          <ExamsPage
            lang={lang}
            highlightId={highlightId}
            onSelectExam={(id) => handleNavigate('exams', id)}
          />
        );
      case 'status':
        return <StatusDirectoryPage lang={lang} />;
      case 'rejections':
        return <RejectionHelpPage lang={lang} highlightId={highlightId} />;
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
          <WelcomeIntroScreen
            lang={lang}
            onToggleLang={handleToggleLang}
            onGetStarted={() => handleCompleteWelcome('home')}
            onExploreServices={() => handleCompleteWelcome('services')}
          />
        ) : (
          <Layout
            lang={lang}
            onToggleLang={handleToggleLang}
            activePage={activePage}
            onNavigate={(page, targetId) => handleNavigate(page, targetId)}
            onOpenAuth={handleOpenAuth}
          >
            {renderPage()}
          </Layout>
        )}
        <AuthModal
          isOpen={authModalOpen}
          initialMode={authModalMode}
          lang={lang}
          onClose={() => setAuthModalOpen(false)}
          onSuccess={() => handleNavigate('dashboard')}
        />
      </AuthProvider>
    </ErrorBoundary>
  );
}

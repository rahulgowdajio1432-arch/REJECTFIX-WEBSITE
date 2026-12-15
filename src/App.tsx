import { useEffect, useState } from 'react';
import { Layout } from './components/Layout';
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
  'about',
  'privacy',
  'terms',
];

function getInitialPage(): PageId {
  const hash = window.location.hash.replace('#', '') as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'home';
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

  const [activePage, setActivePage] = useState<PageId>(getInitialPage);
  const [highlightId, setHighlightId] = useState<string | null>(null);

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
      setActivePage(getInitialPage());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (page: PageId, targetId?: string) => {
    setActivePage(page);
    setHighlightId(targetId ?? null);
    window.location.hash = page === 'home' ? '' : page;
  };

  const handleToggleLang = () => {
    setLang((prev) => (prev === 'en' ? 'kn' : 'en'));
  };

  const renderPage = () => {
    switch (activePage) {
      case 'home':
        return <HomeDashboard lang={lang} onNavigate={handleNavigate} />;
      case 'services':
        return <ServicesPage lang={lang} highlightId={highlightId} />;
      case 'districts':
        return <DistrictsPage lang={lang} highlightId={highlightId} />;
      case 'scholarships':
        return <ScholarshipsPage lang={lang} highlightId={highlightId} />;
      case 'exams':
        return <ExamsPage lang={lang} highlightId={highlightId} />;
      case 'status':
        return <StatusDirectoryPage lang={lang} />;
      case 'rejections':
        return <RejectionHelpPage lang={lang} highlightId={highlightId} />;
      case 'notifications':
        return <NotificationsPage lang={lang} />;
      case 'help':
        return <HelpCenterPage lang={lang} />;
      case 'about':
        return <LegalAboutPage lang={lang} mode="about" onNavigate={handleNavigate} />;
      case 'privacy':
        return <LegalAboutPage lang={lang} mode="privacy" onNavigate={handleNavigate} />;
      case 'terms':
        return <LegalAboutPage lang={lang} mode="terms" onNavigate={handleNavigate} />;
      default:
        return <HomeDashboard lang={lang} onNavigate={handleNavigate} />;
    }
  };

  return (
    <Layout
      lang={lang}
      onToggleLang={handleToggleLang}
      activePage={activePage}
      onNavigate={(page) => handleNavigate(page)}
    >
      {renderPage()}
    </Layout>
  );
}

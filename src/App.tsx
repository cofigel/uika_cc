import React, { Suspense, lazy, useEffect } from 'react';
import { HashRouter, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { AppProvider, useApp, usePersona } from './context/AppContext';
import { AmbientStage, FloatingControls } from './components/layout/AmbientStage';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { MobileBottomBar } from './components/layout/MobileBottomBar';
import { GlobalSearchModal } from './components/layout/GlobalSearchModal';
import { ErrorBoundary } from './components/shared/ErrorBoundary';

const HomePage = lazy(() => import('./pages/HomePage').then((m) => ({ default: m.HomePage })));
const ProfilePage = lazy(() => import('./pages/ProfilePage').then((m) => ({ default: m.ProfilePage })));
const GoodsPage = lazy(() => import('./pages/GoodsPage').then((m) => ({ default: m.GoodsPage })));
const MusicPage = lazy(() => import('./pages/MusicPage').then((m) => ({ default: m.MusicPage })));
const ChroniclePage = lazy(() => import('./pages/ChroniclePage').then((m) => ({ default: m.ChroniclePage })));
const GalleryPage = lazy(() => import('./pages/GalleryPage').then((m) => ({ default: m.GalleryPage })));
const GamePage = lazy(() => import('./pages/GamePage').then((m) => ({ default: m.GamePage })));

const HALL_ROUTES = ['/', '/profile', '/goods', '/music', '/chronicle', '/gallery', '/game'];

const DocumentHeadSync: React.FC = () => {
  const { pathname } = useLocation();
  const { t } = useApp();
  const { persona } = usePersona();

  useEffect(() => {
    const pageTitleMap: Record<string, string> = {
      '/': t.nav.home,
      '/profile': t.nav.profile,
      '/goods': t.nav.goods,
      '/music': t.nav.music,
      '/chronicle': t.nav.chronicle,
      '/gallery': t.nav.gallery,
      '/game': t.nav.game,
    };
    const label = pageTitleMap[pathname] || t.nav.home;
    document.title = `${label} · UIKA.CC`;
  }, [pathname, t]);

  useEffect(() => {
    const iconHref = persona === 'uika' ? './favicon-uika.svg' : './favicon-doloris.svg';
    let link = document.getElementById('uika-favicon') as HTMLLinkElement | null;
    if (!link) {
      link = document.createElement('link');
      link.id = 'uika-favicon';
      link.rel = 'icon';
      link.type = 'image/svg+xml';
      document.head.appendChild(link);
    }
    link.href = iconHref;
  }, [persona]);

  return null;
};

const ScrollToTopOnRoute: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
};

const HallShortcuts: React.FC = () => {
  const navigate = useNavigate();
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const idx = Number(e.key) - 1;
      if (idx >= 0 && idx < HALL_ROUTES.length) {
        e.preventDefault();
        navigate(HALL_ROUTES[idx]!);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [navigate]);
  return null;
};

const PageFallback: React.FC = () => (
  <div className="uika-font-en py-24 text-center text-xs tracking-[0.28em] uppercase" style={{ color: 'var(--uika-accent)' }}>
    Loading Exhibition...
  </div>
);

export const App: React.FC = () => {
  return (
    <AppProvider>
      <HashRouter>
        <DocumentHeadSync />
        <ScrollToTopOnRoute />
        <HallShortcuts />
        <AmbientStage />
        <div className="relative z-10 flex min-h-screen flex-col">
          <Header />
          <GlobalSearchModal />
          <main className="mx-auto w-full max-w-[1320px] flex-1 px-4 py-6 sm:px-8 sm:py-10 lg:px-10 lg:py-12 2xl:max-w-[1440px]">
            <ErrorBoundary>
              <Suspense fallback={<PageFallback />}>
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/profile" element={<ProfilePage />} />
                  <Route path="/goods" element={<GoodsPage />} />
                  <Route path="/music" element={<MusicPage />} />
                  <Route path="/chronicle" element={<ChroniclePage />} />
                  <Route path="/gallery" element={<GalleryPage />} />
                  <Route path="/game" element={<GamePage />} />
                  {/* Legacy route redirects so existing bookmarks keep working seamlessly */}
                  <Route path="/events" element={<Navigate to="/chronicle" replace />} />
                  <Route path="/tools" element={<Navigate to="/gallery" replace />} />
                  <Route path="/cards" element={<Navigate to="/game?section=cards" replace />} />
                  <Route path="/story" element={<Navigate to="/game?section=stories" replace />} />
                  <Route path="*" element={<HomePage />} />
                </Routes>
              </Suspense>
            </ErrorBoundary>
          </main>
          <Footer />
          <MobileBottomBar />
          <FloatingControls />
        </div>
      </HashRouter>
    </AppProvider>
  );
};

export default App;

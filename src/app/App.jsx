import { Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import Navbar from '@/shared/layout/Navbar.jsx';
import PageShell from '@/shared/layout/PageShell.jsx';
import PageTransition from '@/shared/layout/PageTransition.jsx';
import ScrollToTop from '@/shared/layout/ScrollToTop.jsx';
import ErrorBoundary from './ErrorBoundary.jsx';
import { NotFound, ROUTES } from './routes.jsx';

export default function App() {
  return (
    <PageShell>
      <a
        href="#contenu"
        className="sr-only z-[80] bg-accent p-3 text-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Aller au contenu
      </a>
      <ScrollToTop />
      <PageTransition />
      <Navbar />
      <main id="contenu">
        <ErrorBoundary>
          <Suspense fallback={<div className="min-h-screen" />}>
            <Routes>
              {Object.entries(ROUTES).map(([path, Page]) => (
                <Route key={path} path={path} element={<Page />} />
              ))}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </ErrorBoundary>
      </main>
    </PageShell>
  );
}

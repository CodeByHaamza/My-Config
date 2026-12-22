import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { findPage } from '@/shared/siteMap.js';

// Allume la couleur de la page courante et met à jour le titre de l'onglet.
export default function PageShell({ children }) {
  const { pathname } = useLocation();
  const page = findPage(pathname);

  useEffect(() => {
    document.title = page && page.path !== '/' ? `${page.title} · My Config` : 'My Config';
  }, [page]);

  return (
    <div
      className="accent-scope min-h-screen"
      style={{ '--accent': page?.accent, '--accent-2': page?.accent2 ?? page?.accent }}
    >
      {children}
    </div>
  );
}

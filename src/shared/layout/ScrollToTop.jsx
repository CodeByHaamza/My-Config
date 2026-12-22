import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Remet le scroll en haut à chaque changement de page (React Router ne le fait
// pas par défaut). Saut immédiat pour arriver au début du hero.
export default function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

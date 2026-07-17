import { useLocation } from 'react-router-dom';
import GlitchText from './GlitchText.jsx';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js';

// Transition en « splash » : à chaque navigation, un panneau plein écran affiche
// le nom de la destination en gros, avec l'effet GlitchText (séparation RGB),
// puis s'efface pour révéler la page. key={pathname} → rejoué à chaque route.
// Désactivé si prefers-reduced-motion.
const LABELS = [
  [/^\/composants\/gpu/, 'GPU'],
  [/^\/composants\/cpu/, 'CPU'],
  [/^\/composants\/ram/, 'RAM'],
  [/^\/composants\/watercooling/, 'WATERCOOLING'],
  [/^\/composants\/stockage/, 'STOCKAGE'],
  [/^\/composants\/carte-mere/, 'CARTE MÈRE'],
  [/^\/composants\/alimentation/, 'ALIMENTATION'],
  [/^\/composants\/boitier/, 'BOÎTIER'],
  [/^\/composants/, 'COMPOSANTS'],
  [/^\/peripheriques/, 'PÉRIPHÉRIQUES'],
  [/^\/jeux/, 'JEUX'],
  [/^\/logiciels/, 'LOGICIELS'],
  [/^\/profil/, 'PROFIL'],
];

function labelFor(pathname) {
  const match = LABELS.find(([re]) => re.test(pathname));
  return match ? match[1] : 'MY CONFIG';
}

export default function GlitchTransition() {
  const { pathname } = useLocation();
  const reducedMotion = usePrefersReducedMotion();

  if (reducedMotion) return null;

  return (
    <div
      key={pathname}
      aria-hidden="true"
      className="glitch-splash pointer-events-none fixed inset-0 z-[60] flex items-center justify-center bg-[#0a0c12]"
    >
      <div className="glitch-materialize">
        <GlitchText
          className="font-display px-6 text-center text-5xl font-black tracking-widest uppercase sm:text-7xl"
          color1="#ff0080"
          color2="#40e0d0"
        >
          {labelFor(pathname)}
        </GlitchText>
      </div>
    </div>
  );
}

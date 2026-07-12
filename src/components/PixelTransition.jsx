import { useLocation } from 'react-router-dom';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js';

// Transition « hack / glitch » façon Watch Dogs, rejouée à chaque navigation
// (key={pathname} → les animations CSS se relancent). Plutôt qu'une grille
// uniforme : la vraie page dessous est floutée/distordue par à-coups
// (backdrop-filter), des blocs néon surgissent au hasard, des barres de tearing
// balaient l'écran. Désactivée si prefers-reduced-motion.
const NEON = ['#ff0080', '#40e0d0', '#8a2be2', '#ffffff'];
const BLOCKS = 14;
const BARS = 6;

// Pseudo-aléatoire déterministe (pur, pas de Math.random pendant le render).
function rand(i) {
  const x = Math.sin(i * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

export default function PixelTransition() {
  const { pathname } = useLocation();
  const reducedMotion = usePrefersReducedMotion();

  if (reducedMotion) return null;

  return (
    <div
      key={pathname}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60] overflow-hidden"
    >
      {/* Distorsion / flou de la vraie page dessous */}
      <div className="glitch-distort" />

      {/* Blocs néon aléatoires (parfois là, parfois pas) */}
      {Array.from({ length: BLOCKS }, (_, i) => {
        const color = NEON[Math.floor(rand(i * 4.2) * NEON.length)];
        const w = 6 + rand(i * 1.7) * 26;
        const h = 3 + rand(i * 2.9) * 12;
        return (
          <div
            key={`blk-${i}`}
            className="glitch-block"
            style={{
              top: `${rand(i * 3.1) * 90}%`,
              left: `${rand(i * 5.9) * 92}%`,
              width: `${w}%`,
              height: `${h}%`,
              background: color,
              boxShadow: `0 0 12px ${color}`,
              animationDelay: `${rand(i * 6.3) * 0.4}s`,
              animationDuration: `${0.45 + rand(i) * 0.4}s`,
            }}
          />
        );
      })}

      {/* Barres de déchirure horizontales (screen tearing) */}
      {Array.from({ length: BARS }, (_, i) => {
        const color = i % 2 === 0 ? NEON[0] : NEON[1]; // magenta / cyan
        return (
          <div
            key={`bar-${i}`}
            className="glitch-bar"
            style={{
              top: `${rand(i * 5.1) * 92}%`,
              height: `${2 + rand(i * 2.2) * 4}%`,
              background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
              animationDelay: `${rand(i * 7.3) * 0.4}s`,
              animationDuration: `${0.35 + rand(i) * 0.3}s`,
            }}
          />
        );
      })}

      {/* Scintillement global façon interférence */}
      <div className="glitch-flicker" style={{ backgroundColor: 'rgba(64, 224, 208, 0.35)' }} />
    </div>
  );
}

import { motion, useReducedMotion } from 'framer-motion';

// Transition d'entrée/sortie propre à chaque univers, jouée par
// <AnimatePresence> dans App.jsx au changement de route. Chaque univers a sa
// « signature » de transition — l'unité vient de la structure, l'identité de
// l'ambiance (cf. brief). prefers-reduced-motion → simple fondu court.
const VARIANTS = {
  // Premium (Landing / Hub / Périphériques) : fondu élégant, léger glissement.
  premium: {
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -12 },
    transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
  },
  // RGB Gamer (Composants) : « pop » énergique avec un léger zoom.
  rgb: {
    initial: { opacity: 0, scale: 0.97, filter: 'brightness(1.6)' },
    animate: { opacity: 1, scale: 1, filter: 'brightness(1)' },
    exit: { opacity: 0, scale: 1.02, filter: 'brightness(1.4)' },
    transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] },
  },
  // Tech Blueprint (Logiciels) : effet « scan » de haut en bas.
  blueprint: {
    initial: { opacity: 0, clipPath: 'inset(0 0 100% 0)' },
    animate: { opacity: 1, clipPath: 'inset(0 0 0% 0)' },
    exit: { opacity: 0, clipPath: 'inset(100% 0 0 0)' },
    transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
  },
  // Jeux : fondu au noir plus « cinématique ».
  game: {
    initial: { opacity: 0, scale: 1.04 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.98 },
    transition: { duration: 0.45, ease: 'easeInOut' },
  },
};

const REDUCED = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: 0.15 },
};

export default function UniverseTransition({ type = 'premium', children }) {
  const reducedMotion = useReducedMotion();
  const variant = reducedMotion ? REDUCED : (VARIANTS[type] ?? VARIANTS.premium);

  return (
    <motion.div
      initial="initial"
      animate="animate"
      exit="exit"
      variants={variant}
      transition={variant.transition}
    >
      {children}
    </motion.div>
  );
}

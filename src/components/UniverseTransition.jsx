import { motion, useReducedMotion } from 'framer-motion';

// Fondu doux du contenu à chaque changement de route. L'effet marquant est
// désormais porté par le balayage pixel néon (PixelTransition) ; ici on se
// contente d'un fondu discret pour que la page apparaisse proprement dessous.
// `type` est conservé pour compatibilité mais toutes les valeurs se valent.
const FADE = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] },
};

const REDUCED = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: 0.15 },
};

export default function UniverseTransition({ children }) {
  const reducedMotion = useReducedMotion();
  const variant = reducedMotion ? REDUCED : FADE;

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

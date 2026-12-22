import { useEffect, useRef, useState } from 'react';

// Première manette branchée, lue à chaque image dans une ref (pas de rendu
// React à 60 Hz) ; `name` ne change qu'au branchement.
export function useGamepad() {
  const pad = useRef(null);
  const [name, setName] = useState(null);

  useEffect(() => {
    if (!navigator.getGamepads) return undefined;
    let frame = 0;
    let known = null;
    const read = () => {
      const found = [...navigator.getGamepads()].find((g) => g?.connected) ?? null;
      pad.current = found;
      const id = found?.id.replace(/\s*\(.*$/, '') ?? null;
      if (id !== known) {
        known = id;
        setName(id);
      }
      frame = requestAnimationFrame(read);
    };
    frame = requestAnimationFrame(read);
    return () => cancelAnimationFrame(frame);
  }, []);

  return { pad, name };
}

// Zone morte : en dessous, on considère que le joystick est au repos.
export const deadzone = (value, limit = 0.08) => (Math.abs(value) < limit ? 0 : value);

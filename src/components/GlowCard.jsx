import { useCallback, useEffect, useRef } from 'react';

// Adapté du composant « Glowing Effect » d'Aceternity, récupéré via le MCP
// 21st.dev : une bordure en dégradé conique qui s'oriente vers le pointeur
// quand il approche de la carte. Réécrit sans framer-motion (easing rAF
// maison) et recoloré aux couleurs RGB Gamer du projet (voir index.css,
// classe .glow-effect).

export default function GlowCard({
  children,
  className = '',
  contentClassName = '',
  spread = 45,
  proximity = 64,
  inactiveZone = 0.01,
  borderWidth = 2,
}) {
  const effectRef = useRef(null);
  const lastPosition = useRef({ x: 0, y: 0 });
  const moveFrame = useRef(0);
  const angleFrame = useRef(0);

  const handleMove = useCallback(
    (event) => {
      const element = effectRef.current;
      if (!element) return;

      cancelAnimationFrame(moveFrame.current);
      moveFrame.current = requestAnimationFrame(() => {
        const { left, top, width, height } = element.getBoundingClientRect();
        const mouseX = event?.x ?? lastPosition.current.x;
        const mouseY = event?.y ?? lastPosition.current.y;
        if (event) lastPosition.current = { x: mouseX, y: mouseY };

        const centerX = left + width / 2;
        const centerY = top + height / 2;
        const distanceFromCenter = Math.hypot(mouseX - centerX, mouseY - centerY);
        if (distanceFromCenter < 0.5 * Math.min(width, height) * inactiveZone) {
          element.style.setProperty('--active', '0');
          return;
        }

        const isActive =
          mouseX > left - proximity &&
          mouseX < left + width + proximity &&
          mouseY > top - proximity &&
          mouseY < top + height + proximity;
        element.style.setProperty('--active', isActive ? '1' : '0');
        if (!isActive) return;

        const currentAngle = parseFloat(element.style.getPropertyValue('--start')) || 0;
        const targetAngle = (180 * Math.atan2(mouseY - centerY, mouseX - centerX)) / Math.PI + 90;
        const angleDiff = ((targetAngle - currentAngle + 180) % 360) - 180;

        cancelAnimationFrame(angleFrame.current);
        const startTime = performance.now();
        const duration = 500;
        const step = (now) => {
          const t = Math.min((now - startTime) / duration, 1);
          const eased = 1 - Math.pow(1 - t, 3);
          element.style.setProperty('--start', String(currentAngle + angleDiff * eased));
          if (t < 1) angleFrame.current = requestAnimationFrame(step);
        };
        angleFrame.current = requestAnimationFrame(step);
      });
    },
    [inactiveZone, proximity],
  );

  useEffect(() => {
    const handleScroll = () => handleMove();
    const handlePointerMove = (event) => handleMove(event);

    window.addEventListener('scroll', handleScroll, { passive: true });
    document.body.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => {
      cancelAnimationFrame(moveFrame.current);
      cancelAnimationFrame(angleFrame.current);
      window.removeEventListener('scroll', handleScroll);
      document.body.removeEventListener('pointermove', handlePointerMove);
    };
  }, [handleMove]);

  return (
    <div className={`relative rounded-2xl border border-white/10 ${className}`}>
      <div
        ref={effectRef}
        aria-hidden="true"
        className="glow-effect"
        style={{
          '--start': '0',
          '--active': '0',
          '--spread': spread,
          '--glow-border-width': `${borderWidth}px`,
        }}
      />
      {/* Pas d'overflow-hidden ici : les tooltips (TermTip) débordent de la carte. */}
      <div className={`relative h-full rounded-2xl ${contentClassName}`}>{children}</div>
    </div>
  );
}

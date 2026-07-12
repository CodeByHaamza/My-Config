import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js';

// Adapté du « Glow Hero Section » de dhiluxui, récupéré via le MCP 21st.dev :
// maillage canvas qui se déforme à l'approche du pointeur. Recoloré en
// dégradé rose → turquoise, dimensionné sur son conteneur (pas la fenêtre)
// et rendu statique quand prefers-reduced-motion est actif.

const GRID_SIZE = 44;
const MAX_DIST = 160;

export default function MeshGlowBackground({ className = '' }) {
  const canvasRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;
    const mouse = { x: undefined, y: undefined };
    let points = [];
    let animationFrameId = 0;

    const init = () => {
      points = [];
      const cols = Math.ceil(canvas.width / GRID_SIZE);
      const rows = Math.ceil(canvas.height / GRID_SIZE);
      for (let i = 0; i <= cols; i++) {
        for (let j = 0; j <= rows; j++) {
          points.push({
            x: i * GRID_SIZE,
            y: j * GRID_SIZE,
            ox: i * GRID_SIZE,
            oy: j * GRID_SIZE,
            z: 0,
          });
        }
      }
    };

    const updatePoint = (p) => {
      if (mouse.x !== undefined) {
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < MAX_DIST) {
          const angle = Math.atan2(dy, dx);
          const force = (MAX_DIST - dist) / MAX_DIST;
          p.x += Math.cos(angle) * force * 5;
          p.y += Math.sin(angle) * force * 5;
          p.z = force * 20;
        }
      }
      p.x += (p.ox - p.x) * 0.1;
      p.y += (p.oy - p.y) * 0.1;
      p.z += (0 - p.z) * 0.1;
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const cols = Math.ceil(canvas.width / GRID_SIZE);
      const rows = Math.ceil(canvas.height / GRID_SIZE);

      const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      gradient.addColorStop(0, 'rgba(255, 0, 128, 0.16)');
      gradient.addColorStop(1, 'rgba(64, 224, 208, 0.16)');
      ctx.strokeStyle = gradient;

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const p1 = points[i * (rows + 1) + j];
          const p2 = points[i * (rows + 1) + (j + 1)];
          const p3 = points[(i + 1) * (rows + 1) + j];
          if (p1 && p2) {
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.lineWidth = 1 + p1.z / 10;
            ctx.stroke();
          }
          if (p1 && p3) {
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p3.x, p3.y);
            ctx.lineWidth = 1 + p1.z / 10;
            ctx.stroke();
          }
        }
      }
    };

    const animate = () => {
      points.forEach(updatePoint);
      draw();
      animationFrameId = requestAnimationFrame(animate);
    };

    const resize = () => {
      const parent = canvas.parentElement;
      canvas.width = parent.clientWidth;
      canvas.height = parent.clientHeight;
      init();
      if (reducedMotion) draw();
    };

    const handlePointerMove = (event) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = event.clientX - rect.left;
      mouse.y = event.clientY - rect.top;
    };
    const handlePointerLeave = () => {
      mouse.x = undefined;
      mouse.y = undefined;
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas.parentElement);
    resize();

    if (!reducedMotion) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true });
      window.addEventListener('pointerleave', handlePointerLeave, { passive: true });
      animate();
    }

    return () => {
      observer.disconnect();
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 ${className}`}
    />
  );
}

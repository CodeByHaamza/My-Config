import { useEffect, useRef, useState } from 'react';
import { scoreCircle } from './circle.js';

const verdict = (score) =>
  score >= 92
    ? 'Aucun démon ne passera.'
    : score >= 75
      ? 'Solide. Un petit démon pourrait se faufiler.'
      : score >= 45
        ? 'Une patate. Les démons rigolent.'
        : 'Ce n’est pas un cercle, c’est une invitation.';

// Un pinceau dont l'épaisseur dépend de la vitesse du geste.
export default function InkCircle() {
  const canvas = useRef(null);
  const stroke = useRef([]);
  const [result, setResult] = useState(null);

  useEffect(() => {
    const el = canvas.current;
    const fit = () => {
      el.width = el.clientWidth;
      el.height = el.clientHeight;
    };
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);

  const at = (event) => {
    const rect = canvas.current.getBoundingClientRect();
    return [event.clientX - rect.left, event.clientY - rect.top, event.timeStamp];
  };
  const down = (event) => {
    event.currentTarget.setPointerCapture?.(event.pointerId);
    canvas.current.getContext('2d').clearRect(0, 0, canvas.current.width, canvas.current.height);
    stroke.current = [at(event)];
    setResult(null);
  };
  const move = (event) => {
    const points = stroke.current;
    if (!points.length || !event.buttons) return;
    const last = points[points.length - 1];
    const next = at(event);
    const length = Math.hypot(next[0] - last[0], next[1] - last[1]);
    if (length < 3) return;
    const speed = length / Math.max(1, next[2] - last[2]);
    const ctx = canvas.current.getContext('2d');
    ctx.lineCap = 'round';
    ctx.strokeStyle = 'rgb(18 12 8 / 0.86)';
    ctx.lineWidth = Math.max(5, 30 - speed * 9);
    ctx.beginPath();
    ctx.moveTo(last[0], last[1]);
    ctx.lineTo(next[0], next[1]);
    ctx.stroke();
    ctx.lineWidth = 1.5;
    for (const side of [-1, 1]) {
      const d = side * (9 + ((points.length * 7) % 9));
      ctx.beginPath();
      ctx.moveTo(last[0] + d, last[1] + d * 0.4);
      ctx.lineTo(next[0] + d, next[1] + d * 0.4);
      ctx.stroke();
    }
    points.push(next);
  };
  const up = () => {
    if (!stroke.current.length) return;
    setResult(scoreCircle(stroke.current) ?? { score: 0 });
    stroke.current = [];
  };

  return (
    <div className="relative">
      <canvas
        ref={canvas}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        className="h-[68vh] min-h-96 w-full cursor-crosshair touch-none"
        role="img"
        aria-label="Feuille où tracer un cercle à main levée"
      />
      <div
        className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center"
        aria-live="polite"
      >
        {result ? (
          <>
            <p className="text-7xl text-[#a3231a] sm:text-9xl">{result.score}</p>
            <p className="mt-2 max-w-52 text-xl leading-tight">{verdict(result.score)}</p>
          </>
        ) : (
          <p className="text-2xl text-black/60">Trace un cercle, d’un seul geste</p>
        )}
      </div>
    </div>
  );
}

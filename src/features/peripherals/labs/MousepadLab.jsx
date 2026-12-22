import { useEffect, useRef } from 'react';

// Le tapis à l'échelle (90 × 40 cm). La souris y laisse une traînée LIGHTSYNC.
export default function MousepadLab() {
  const canvas = useRef(null);

  useEffect(() => {
    const el = canvas.current;
    const ctx = el.getContext?.('2d');
    if (!ctx) return undefined;
    const trail = [];
    let target = null;
    let frame = 0;
    const resize = () => {
      const ratio = Math.min(2, window.devicePixelRatio || 1);
      el.width = el.clientWidth * ratio;
      el.height = el.clientHeight * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    };
    const move = (event) => {
      const rect = el.getBoundingClientRect();
      target = [event.clientX - rect.left, event.clientY - rect.top];
    };
    const tick = (now) => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      const cm = w / 90;
      const point = target ?? [
        w * (0.72 + 0.1 * Math.sin(now / 900)),
        h * (0.5 + 0.2 * Math.sin(now / 610)),
      ];
      trail.push([...point, now]);
      while (trail.length && now - trail[0][2] > 900) trail.shift();
      ctx.clearRect(0, 0, w, h);
      // Clavier et repose-poignet, à leur vraie taille.
      ctx.fillStyle = '#1b1e25';
      ctx.fillRect(14 * cm, 7 * cm, 38.2 * cm, 13.6 * cm);
      ctx.fillStyle = '#14161b';
      ctx.fillRect(14 * cm, 21.2 * cm, 38.2 * cm, 7.5 * cm);
      ctx.fillStyle = '#8a94a4';
      ctx.font = `600 ${Math.max(11, 1.5 * cm)}px "Archivo Variable", sans-serif`;
      ctx.fillText('Clavier, 38,2 cm', 15.5 * cm, 14.6 * cm);
      ctx.lineCap = 'round';
      for (let i = 1; i < trail.length; i++) {
        const age = (now - trail[i][2]) / 900;
        ctx.strokeStyle = `hsla(${(now / 12 + i * 5) % 360}, 100%, 62%, ${1 - age})`;
        ctx.lineWidth = (1 - age) * 3.2 * cm;
        ctx.beginPath();
        ctx.moveTo(trail[i - 1][0], trail[i - 1][1]);
        ctx.lineTo(trail[i][0], trail[i][1]);
        ctx.stroke();
      }
      ctx.fillStyle = '#e8ecf2';
      ctx.beginPath();
      ctx.ellipse(point[0], point[1], 3.95 * cm, 6.5 * cm, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#0b0d11';
      ctx.fillRect(point[0] - 0.4 * cm, point[1] - 5.6 * cm, 0.8 * cm, 2.6 * cm);
      frame = requestAnimationFrame(tick);
    };
    const leave = () => {
      target = null;
    };
    resize();
    window.addEventListener('resize', resize);
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
    };
  }, []);

  return (
    <figure>
      <canvas
        ref={canvas}
        className="aspect-[9/4] w-full cursor-none touch-none rounded-lg bg-[#0d0f13] outline-2 -outline-offset-8 outline-white/10 outline-dashed"
        role="img"
        aria-label="Le tapis de 90 par 40 centimètres, avec le clavier et la souris à la même échelle"
      />
      <figcaption className="mt-4 flex justify-between text-sm text-muted">
        <span>90 cm × 40 cm, 2 mm d’épaisseur</span>
        <span>Tout est à l’échelle</span>
      </figcaption>
    </figure>
  );
}

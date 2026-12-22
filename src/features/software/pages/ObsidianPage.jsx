import { useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import SoftPage from '../SoftPage.jsx';
import { relax, siteGraph } from '../logic/graph.js';

export default function ObsidianPage() {
  const canvas = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const el = canvas.current;
    const ctx = el.getContext?.('2d');
    if (!ctx) return undefined;
    const graph = siteGraph();
    for (let i = 0; i < 160; i++) relax(graph);
    let held = null;
    let hover = null;
    let moved = false;
    let frame = 0;
    const view = () => Math.min(el.clientWidth / 860, el.clientHeight / 640);
    const at = (event) => {
      const rect = el.getBoundingClientRect();
      return [
        (event.clientX - rect.left - rect.width / 2) / view(),
        (event.clientY - rect.top - rect.height / 2) / view(),
      ];
    };
    const find = ([x, y]) =>
      graph.nodes.find((n) => Math.hypot(n.x - x, n.y - y) < n.size + 9) ?? null;
    const down = (event) => {
      held = find(at(event));
      moved = false;
      if (held) el.setPointerCapture(event.pointerId);
    };
    const move = (event) => {
      const p = at(event);
      hover = held ?? find(p);
      el.style.cursor = hover ? 'pointer' : 'default';
      if (!held) return;
      if (Math.hypot(held.x - p[0], held.y - p[1]) > 4) moved = true;
      [held.x, held.y] = p;
    };
    const up = () => {
      if (held && !moved) navigate(held.path);
      held = null;
    };
    const draw = () => {
      relax(graph, held);
      const ratio = Math.min(2, window.devicePixelRatio || 1);
      const w = Math.round(el.clientWidth * ratio);
      const h = Math.round(el.clientHeight * ratio);
      if (el.width !== w || el.height !== h) {
        el.width = w;
        el.height = h;
      }
      const s = view() * ratio;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.setTransform(s, 0, 0, s, w / 2, h / 2);
      const near = new Set(
        hover
          ? graph.links
              .filter((l) => l.includes(hover))
              .flat()
              .concat(hover)
          : graph.nodes,
      );
      for (const [a, b] of graph.links) {
        const on = near.has(a) && near.has(b);
        ctx.strokeStyle = on && hover ? '#9a6bff' : `rgb(255 255 255 / ${on ? 0.22 : 0.06})`;
        ctx.lineWidth = on && hover ? 2 : 1;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
      ctx.textAlign = 'center';
      for (const n of graph.nodes) {
        ctx.globalAlpha = near.has(n) ? 1 : 0.18;
        ctx.fillStyle = n.color;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n === hover ? n.size + 3 : n.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#e6e9ef';
        ctx.font = `${n.size > 8 ? 700 : 500} ${n.size > 8 ? 15 : 12.5}px "Archivo Variable", sans-serif`;
        ctx.fillText(n.title, n.x, n.y + n.size + 17);
      }
      ctx.globalAlpha = 1;
      frame = requestAnimationFrame(draw);
    };
    el.addEventListener('pointerdown', down);
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerup', up);
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener('pointerdown', down);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerup', up);
    };
  }, [navigate]);

  return (
    <SoftPage
      id="obsidian"
      title="Tout est relié"
      intro="Mes notes vivent sous forme de liens plutôt que de dossiers. Voilà ce site vu pareil : attrape une page pour la secouer, clique pour y aller."
    >
      <canvas
        ref={canvas}
        className="h-[72vh] w-full touch-none rounded-2xl bg-panel"
        role="img"
        aria-label="Graphe des pages du site"
      />
      <p className="mt-4 text-muted">
        Au clavier, le même plan existe en version texte sur la page{' '}
        <Link to="/logiciels/terminal" className="text-accent-soft underline underline-offset-4">
          Terminal
        </Link>
        .
      </p>
    </SoftPage>
  );
}

import { useEffect, useRef } from 'react';
import { ReactCompareSlider } from 'react-compare-slider';

const LINES = [
  ['#7d8ba1', '// machine.js'],
  ['#ff8f5e', 'export const carte = await brancher("RTX 5080");'],
  ['#d8e2f2', 'for (const image of carte.dessiner({ hz: 144 })) {'],
  ['#8fd0ff', '  ecran.afficher(image); // 8 294 400 pixels'],
  ['#d8e2f2', '}'],
];

function draw(canvas, scale) {
  const w = 1100;
  const h = 460;
  canvas.width = w * scale;
  canvas.height = h * scale;
  const ctx = canvas.getContext('2d');
  ctx.scale(scale, scale);
  ctx.fillStyle = '#0b0f16';
  ctx.fillRect(0, 0, w, h);
  LINES.forEach(([color, line], i) => {
    ctx.fillStyle = color;
    ctx.font = '500 30px "JetBrains Mono Variable", monospace';
    ctx.fillText(line, 40, 80 + i * 52);
  });
  ctx.strokeStyle = '#ff4b4b';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 24; i++) {
    ctx.beginPath();
    ctx.arc(960, 400, 8 + i * 9, Math.PI, Math.PI * 1.5);
    ctx.stroke();
  }
  ctx.fillStyle = '#d8e2f2';
  ctx.font = '500 14px "Archivo Variable", sans-serif';
  ctx.fillText(
    'Le petit texte, c’est là que tout se joue : contrats, terminaux, trois fichiers ouverts côte à côte.',
    40,
    390,
  );
}

function Pane({ scale, label, side }) {
  const canvas = useRef(null);
  useEffect(() => {
    let alive = true;
    const paint = () => alive && canvas.current && draw(canvas.current, scale);
    paint();
    document.fonts?.ready.then(paint);
    return () => {
      alive = false;
    };
  }, [scale]);
  return (
    <div className="relative h-full">
      <canvas
        ref={canvas}
        className="block h-auto w-full"
        style={{ imageRendering: scale < 1 ? 'pixelated' : 'auto' }}
        aria-hidden="true"
      />
      <span className={`absolute top-3 bg-black/75 px-3 py-1 text-sm font-bold text-white ${side}`}>
        {label}
      </span>
    </div>
  );
}

export default function SharpnessLab() {
  return (
    <div>
      <ReactCompareSlider
        aria-label="Comparer Full HD et 4K"
        itemOne={<Pane scale={0.5} label="Full HD" side="left-3" />}
        itemTwo={<Pane scale={2} label="4K" side="right-3" />}
      />
      <p className="mt-5 max-w-2xl leading-relaxed text-muted">
        À 27 pouces, le Full HD donne 82 pixels par pouce et la 4K 163. La simulation grossit les
        pixels pour que la différence se voie, même sur un petit écran.
      </p>
    </div>
  );
}

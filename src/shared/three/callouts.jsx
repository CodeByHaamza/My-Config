import { forwardRef, useImperativeHandle, useRef, useState } from 'react';
import LABELS from 'virtual:etiquettes';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import { damp, ramp } from './math.js';

const GAP = 46;
const point = new THREE.Vector3();

// Légendes de vue éclatée, comme sur une planche technique : deux colonnes de
// part et d'autre de la pièce, chacune reliée à son point par un trait.
export const CalloutLayer = forwardRef(function CalloutLayer(_, ref) {
  const [labels, setLabels] = useState([]);
  const items = useRef([]);
  const lines = useRef([]);
  const dots = useRef([]);
  const root = useRef(null);

  useImperativeHandle(ref, () => ({
    setLabels,
    place(list, opacity) {
      if (!root.current) return;
      root.current.style.opacity = opacity;
      if (opacity <= 0) return;
      list.forEach(({ x, y, lx, ly, left }, i) => {
        const el = items.current[i];
        if (!el) return;
        el.style.transform = `translate(${lx}px, ${ly}px) translate(${left ? '-100%' : '0'}, -50%)`;
        el.style.textAlign = left ? 'right' : 'left';
        const elbow = left ? lx + 34 : lx - 34;
        lines.current[i]?.setAttribute(
          'points',
          `${left ? lx + 8 : lx - 8},${ly} ${elbow},${ly} ${x},${y}`,
        );
        dots.current[i]?.setAttribute('cx', x);
        dots.current[i]?.setAttribute('cy', y);
      });
    },
  }));

  return (
    <div ref={root} className="pointer-events-none absolute inset-0 opacity-0" aria-hidden="true">
      <svg className="absolute inset-0 h-full w-full">
        {labels.map((label, i) => (
          <g key={label}>
            <polyline
              ref={(el) => (lines.current[i] = el)}
              fill="none"
              stroke="var(--accent)"
              strokeWidth="1"
              opacity="0.65"
            />
            <circle ref={(el) => (dots.current[i] = el)} r="3" fill="var(--accent)" />
          </g>
        ))}
      </svg>
      {labels.map((label, i) => (
        <span
          key={label}
          ref={(el) => (items.current[i] = el)}
          className="font-tech absolute top-0 left-0 max-w-56 bg-black/65 px-1.5 py-0.5 text-[13px] leading-tight text-white"
        >
          {LABELS[label] ?? label}
        </span>
      ))}
    </div>
  );
});

// Version 3D : projette le centre des pièces légendées et répartit les textes.
export function CalloutProjector({ model, layer, explode, from = 0.55 }) {
  const { camera, size } = useThree();
  const state = useRef([]);

  useFrame((_, delta) => {
    if (!model || !layer.current) return;
    const opacity = ramp(explode(), from, Math.min(1, from + 0.35));
    if (opacity <= 0) {
      layer.current.place([], 0);
      state.current = [];
      return;
    }
    const nodes = Object.values(model.nodes).filter((n) => n.data.label);
    const pts = nodes.map((n, i) => {
      n.obj.getWorldPosition(point).project(camera);
      return { i, x: ((point.x + 1) / 2) * size.width, y: ((1 - point.y) / 2) * size.height };
    });
    // Le côté est décidé une fois pour toutes, sinon les textes sautent.
    if (state.current.length !== pts.length) {
      const order = [...pts].sort((a, b) => a.x - b.x);
      const half = Math.ceil(order.length / 2);
      state.current = pts.map((p) => ({ left: order.indexOf(p) < half, lx: null, ly: null }));
    }
    const top = size.height * 0.16;
    const bottom = size.height * 0.7;
    for (const left of [true, false]) {
      const side = pts.filter((p) => state.current[p.i].left === left).sort((a, b) => a.y - b.y);
      if (!side.length) continue;
      const edge = left
        ? Math.max(240, Math.min(...side.map((p) => p.x)) - 110)
        : Math.min(size.width - 240, Math.max(...side.map((p) => p.x)) + 110);
      const span = (side.length - 1) * GAP;
      const mean = side.reduce((sum, p) => sum + p.y, 0) / side.length;
      let y = Math.min(Math.max(top, mean - span / 2), Math.max(top, bottom - span));
      for (const p of side) {
        y = Math.max(y, Math.min(p.y, bottom - span));
        const s = state.current[p.i];
        s.lx = s.lx === null ? edge : damp(s.lx, edge, 6, delta);
        s.ly = s.ly === null ? y : damp(s.ly, y, 6, delta);
        y += GAP;
      }
    }
    layer.current.place(
      pts.map((p) => ({ ...p, ...state.current[p.i] })),
      opacity,
    );
  });
  return null;
}

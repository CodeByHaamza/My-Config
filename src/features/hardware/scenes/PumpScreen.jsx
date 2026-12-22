import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { ramp } from '@/shared/three/math.js';

// L'écran de la pompe est une vraie toile redessinée en direct.
export default function PumpScreen({ loaded, progress, accent }) {
  const last = useRef(0);
  const { canvas, texture } = useMemo(() => {
    const el = document.createElement('canvas');
    el.width = 1024;
    el.height = 594;
    const tex = new THREE.CanvasTexture(el);
    tex.colorSpace = THREE.SRGBColorSpace;
    return { canvas: el, texture: tex };
  }, []);

  useEffect(() => {
    const node = loaded?.nodes.ecran;
    if (!node) return undefined;
    const plane = new THREE.Mesh(
      new THREE.PlaneGeometry(1.43, 0.83),
      new THREE.MeshBasicMaterial({ map: texture, toneMapped: false }),
    );
    plane.position.z = 0.004;
    node.obj.add(plane);
    return () => {
      node.obj.remove(plane);
      plane.geometry.dispose();
      plane.material.dispose();
    };
  }, [loaded, texture]);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (t - last.current < 1 / 24) return;
    last.current = t;
    drawScreen(canvas.getContext('2d'), t, progress?.get() ?? 0, accent);
    texture.needsUpdate = true;
  });
  return null;
}

function drawScreen(c, t, p, accent) {
  const load = 0.5 + 0.35 * Math.sin(t * 0.7) + 0.15 * Math.sin(t * 2.3);
  const temp = 44 + load * 27;
  c.fillStyle = '#04070c';
  c.fillRect(0, 0, 1024, 594);
  // Vagues de liquide : leur hauteur suit la température.
  for (let k = 0; k < 4; k++) {
    c.beginPath();
    c.moveTo(0, 594);
    for (let x = 0; x <= 1024; x += 16) {
      const y =
        430 - load * 150 + k * 42 + Math.sin(x * 0.007 + t * (1.4 + k * 0.4) + k) * (26 + k * 6);
      c.lineTo(x, y);
    }
    c.lineTo(1024, 594);
    c.fillStyle = `hsla(${200 - load * 190}, 95%, ${34 + k * 9}%, 0.45)`;
    c.fill();
  }
  c.fillStyle = '#fff';
  c.textAlign = 'left';
  c.font = '800 250px "Archivo Variable", sans-serif';
  c.fillText(`${Math.round(temp)}°`, 56, 270);
  c.font = '600 40px "JetBrains Mono Variable", monospace';
  c.fillText('CPU 9950X3D', 64, 336);
  c.textAlign = 'right';
  c.fillStyle = accent;
  c.fillText(new Date().toLocaleTimeString('fr-FR'), 964, 92);
  c.fillStyle = '#fff';
  c.fillText(`POMPE ${Math.round(2500 + load * 700)} tr/min`, 964, 148);
  c.globalAlpha = ramp(p, 0.8, 0.9);
  c.fillText('ROG RYUO IV', 964, 540);
  c.globalAlpha = 1;
}

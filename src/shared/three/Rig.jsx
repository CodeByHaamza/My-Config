import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import { damp, lerp, sampleShots } from './math.js';

const RAD = Math.PI / 180;

// Caméra scénarisée : une liste de plans { at, az, el, zoom, shift, lift, e }
// suivie au fil du défilement. S'y ajoutent un léger balancement, le regard qui
// suit la souris et la possibilité de faire tourner la pièce en glissant.
export default function Rig({ shots, progress, bounds, explode, still = false }) {
  const { camera, gl, size } = useThree();
  const live = useRef({ mx: 0, my: 0, drag: 0, dragV: 0, p: null });

  useEffect(() => {
    const el = gl.domElement;
    const state = live.current;
    let last = null;
    const move = (event) => {
      state.tx = event.clientX / window.innerWidth - 0.5;
      state.ty = event.clientY / window.innerHeight - 0.5;
      if (last !== null) {
        state.dragV = (event.clientX - last) * 0.4;
        state.drag += state.dragV;
        last = event.clientX;
      }
    };
    const down = (event) => {
      last = event.clientX;
      el.style.cursor = 'grabbing';
    };
    const up = () => {
      last = null;
      el.style.cursor = 'grab';
    };
    el.style.cursor = 'grab';
    el.style.touchAction = 'pan-y';
    el.addEventListener('pointerdown', down);
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerup', up);
    return () => {
      el.removeEventListener('pointerdown', down);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
  }, [gl]);

  useFrame(({ clock }, delta) => {
    const dt = Math.min(delta, 0.05);
    const s = live.current;
    const target = progress.get();
    s.p = s.p === null || still ? target : damp(s.p, target, 7, dt);
    s.mx = damp(s.mx, s.tx ?? 0, 4, dt);
    s.my = damp(s.my, s.ty ?? 0, 4, dt);
    s.drag = damp(s.drag, 0, 0.5, dt);

    const shot = sampleShots(shots, s.p);
    const b = bounds.current;
    if (!b) return;
    const e = explode ? explode() : 0;
    const radius = lerp(b.closed.radius, b.exploded.radius, e);
    const cx = lerp(b.closed.center.x, b.exploded.center.x, e) + (shot.x ?? 0);
    const cy = lerp(b.closed.center.y, b.exploded.center.y, e) + (shot.y ?? 0);
    const cz = lerp(b.closed.center.z, b.exploded.center.z, e) + (shot.z ?? 0);
    const t = still ? 0 : clock.elapsedTime;
    const az = (shot.az + Math.sin(t * 0.35) * 3 + s.mx * 14 - s.drag) * RAD;
    const el = THREE.MathUtils.clamp(shot.el + s.my * 8, -89, 89) * RAD;
    const half = (camera.fov / 2) * RAD;
    const fit = Math.min(1, size.width / size.height);
    const dist = radius / Math.sin(half) / fit / (shot.zoom ?? 1);

    camera.position.set(
      cx + Math.sin(az) * Math.cos(el) * dist,
      cy + Math.sin(el) * dist,
      cz + Math.cos(az) * Math.cos(el) * dist,
    );
    camera.near = Math.max(0.02, dist - radius * 6);
    camera.far = dist + radius * 12;
    camera.lookAt(cx, cy, cz);
    camera.setViewOffset(
      size.width,
      size.height,
      -(shot.shift ?? 0) * size.width,
      (shot.lift ?? 0) * size.height,
      size.width,
      size.height,
    );
    camera.updateProjectionMatrix();
  }, -1);

  return null;
}

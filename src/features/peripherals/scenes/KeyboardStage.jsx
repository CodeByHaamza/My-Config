import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import HeroStage from '@/shared/three/HeroStage.jsx';
import { damp, plateau, ramp } from '@/shared/three/math.js';
import { makeScreen } from '@/features/home/scenes/screens.js';

const SHOTS = [
  { at: 0, az: -22, el: 40, zoom: 0.84, shift: 0.12, lift: 0.1 },
  { at: 0.12, az: -20, el: 40, zoom: 0.92, lift: 0.04 },
  { at: 0.38, az: -36, el: 20, zoom: 1.2 },
  { at: 0.6, az: 24, el: 26, zoom: 1.35 },
  { at: 0.84, az: 4, el: 54, zoom: 1.05 },
  { at: 1, az: 0, el: 58, zoom: 1.0 },
];

const accent = new THREE.Color();
const flash = new THREE.Color('#ffffff');

// Écoute le vrai clavier : touches enfoncées, ondes de choc et texte tapé.
function useTyping() {
  const live = useRef({ down: new Set(), waves: [], text: '' });
  useEffect(() => {
    const state = live.current;
    const down = (event) => {
      if (!event.repeat) {
        state.down.add(event.code);
        state.waves.push({ code: event.code, at: performance.now() });
        if (state.waves.length > 6) state.waves.shift();
      }
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if (event.key === 'Backspace') state.text = state.text.slice(0, -1);
      else if (event.key.length === 1) state.text = (state.text + event.key).slice(-12);
    };
    const up = (event) => state.down.delete(event.code);
    const clear = () => state.down.clear();
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    window.addEventListener('blur', clear);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
      window.removeEventListener('blur', clear);
    };
  }, []);
  return live;
}

function Oled({ loaded, typing, color }) {
  const screen = useMemo(() => makeScreen(520, 300), []);
  useEffect(() => {
    const node = loaded?.nodes.oled;
    if (!node) return undefined;
    const plane = new THREE.Mesh(
      new THREE.PlaneGeometry(0.26, 0.15),
      new THREE.MeshBasicMaterial({ map: screen.texture, toneMapped: false }),
    );
    plane.rotation.x = -Math.PI / 2;
    plane.position.y = 0.004;
    node.obj.add(plane);
    return () => {
      node.obj.remove(plane);
      plane.geometry.dispose();
      plane.material.dispose();
    };
  }, [loaded, screen]);

  useFrame(({ clock }) => {
    const { ctx } = screen;
    const t = clock.elapsedTime;
    const { text } = typing.current;
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, 520, 300);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    if (text) {
      ctx.fillStyle = '#fff';
      ctx.font = `800 ${Math.min(130, 760 / Math.max(4, text.length))}px "Archivo Variable", sans-serif`;
      ctx.fillText(text, 260, 150, 490);
    } else {
      // Au repos : un petit égaliseur.
      for (let i = 0; i < 13; i++) {
        const h = 40 + 90 * Math.abs(Math.sin(t * 2.2 + i * 0.7) * Math.sin(t * 1.3 + i));
        ctx.fillStyle = color;
        ctx.fillRect(52 + i * 33, 230 - h, 20, h);
      }
    }
    screen.texture.needsUpdate = true;
  });
  return null;
}

export default function KeyboardStage(props) {
  const { progress, page } = props;
  const typing = useTyping();
  const depth = useRef({});
  accent.set(page.accent);

  return (
    <HeroStage
      {...props}
      model="kb_azoth_96"
      shots={SHOTS}
      curve={(p) => plateau(p, 0.12, 0.34, 0.68, 0.84)}
      bloom={0.8}
      level={1.2}
      animate={(nodes, { t, dt, e }) => {
        const now = performance.now();
        const { down, waves } = typing.current;
        while (waves.length && now - waves[0].at > 1400) waves.shift();
        const dance = ramp(progress.get(), 0.4, 0.55) * e;
        let energy = 0;
        for (const node of Object.values(nodes)) {
          const { key } = node.data;
          if (!key) continue;
          const pressed = down.has(key) ? 1 : 0;
          const d = (depth.current[key] = damp(
            depth.current[key] ?? 0,
            pressed,
            pressed ? 40 : 14,
            dt,
          ));
          node.obj.position.y -= d * 0.034;
          // Vague en vue éclatée, puis onde de choc autour de chaque frappe.
          node.obj.position.y +=
            dance * 0.13 * Math.sin(node.base.x * 2.6 - t * 3.2 + node.base.z * 1.5);
          for (const wave of waves) {
            const source = nodes[`touche_${wave.code}`];
            if (!source) continue;
            const age = (now - wave.at) / 1000;
            const dist = Math.hypot(source.base.x - node.base.x, source.base.z - node.base.z);
            const front = Math.exp(-(((dist - age * 3.4) / 0.3) ** 2)) * Math.exp(-age * 2.4);
            node.obj.position.y += front * 0.09;
          }
          energy = Math.max(energy, d);
        }
        const led = nodes.retro?.mats.led;
        if (led) {
          led.emissive
            .setHSL((0.88 + Math.sin(t * 0.4) * 0.1) % 1, 1, 0.55)
            .lerp(flash, energy * 0.4);
          led.emissiveIntensity = 1.5 + energy * 2.4;
        }
      }}
    >
      {({ loaded }) => <Oled loaded={loaded} typing={typing} color={page.accent2} />}
    </HeroStage>
  );
}

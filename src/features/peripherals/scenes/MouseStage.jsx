import { useEffect, useRef } from 'react';
import HeroStage from '@/shared/three/HeroStage.jsx';
import { damp, plateau, ramp } from '@/shared/three/math.js';

const SHOTS = [
  { at: 0, az: 142, el: 30, zoom: 0.8, shift: 0.2, lift: 0.04 },
  { at: 0.12, az: 150, el: 32, zoom: 0.9 },
  { at: 0.38, az: 118, el: 24, zoom: 1.02 },
  { at: 0.6, az: 206, el: 26, zoom: 1.3 },
  { at: 0.82, az: 186, el: 48, zoom: 1.05 },
  { at: 1, az: 180, el: 56, zoom: 1.0 },
];
const BUTTONS = { 0: 'gauche', 1: 'molette', 2: 'droit', 3: 'g4', 4: 'g5' };

export default function MouseStage(props) {
  const { progress } = props;
  const live = useRef({ down: new Set(), wheel: 0, press: {} });

  useEffect(() => {
    const state = live.current;
    const down = (event) => state.down.add(BUTTONS[event.button]);
    const up = (event) => state.down.delete(BUTTONS[event.button]);
    const wheel = (event) => {
      state.wheel += Math.sign(event.deltaY) * 0.5;
    };
    window.addEventListener('pointerdown', down);
    window.addEventListener('pointerup', up);
    window.addEventListener('wheel', wheel, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', down);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('wheel', wheel);
    };
  }, []);

  return (
    <HeroStage
      {...props}
      model="mouse_g502x"
      shots={SHOTS}
      curve={(p) => plateau(p, 0.12, 0.34, 0.54, 0.72)}
      level={1.4}
      bloom={1.1}
      animate={(nodes, { t, dt }) => {
        const state = live.current;
        const show = ramp(progress.get(), 0.4, 0.55);
        for (const node of Object.values(nodes)) {
          const { btn, led } = node.data;
          if (btn) {
            const target = state.down.has(btn) ? 1 : 0;
            const d = (state.press[btn] = damp(state.press[btn] ?? 0, target, 26, dt));
            node.obj.position.y -= d * 0.035;
          }
          if (led) {
            const i = Number(node.name.split('_')[1]);
            node.mats.led.emissive.setHSL((t * 0.12 + i * 0.075) % 1, 1, 0.55);
            node.mats.led.emissiveIntensity = 2 + show * 1.6 + Math.sin(t * 3 - i * 0.8) * 0.8;
          }
        }
        const wheel = nodes.molette;
        if (wheel) wheel.obj.rotation.x = damp(wheel.obj.rotation.x, state.wheel, 9, dt);
      }}
    />
  );
}

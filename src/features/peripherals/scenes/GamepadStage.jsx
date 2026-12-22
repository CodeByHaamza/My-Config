import HeroStage from '@/shared/three/HeroStage.jsx';
import { damp, plateau } from '@/shared/three/math.js';
import { deadzone, useGamepad } from '../useGamepad.js';

const SHOTS = [
  { at: 0, az: -24, el: 12, zoom: 0.8, shift: 0.19, lift: 0.02 },
  { at: 0.12, az: -20, el: 12, zoom: 0.9 },
  { at: 0.38, az: -46, el: 20, zoom: 1.0 },
  { at: 0.58, az: 26, el: 8, zoom: 1.4, x: -0.15, y: -0.1 },
  { at: 0.82, az: 0, el: 14, zoom: 1.0 },
  { at: 1, az: 0, el: 10, zoom: 1.02 },
];

// Ordre des boutons dans l'API Gamepad (disposition « standard »).
const ORDER = ['A', 'B', 'X', 'Y', 'LB', 'RB', 'LT', 'RT', 'vue', 'menu', 'stick_g', 'stick_d'];
const TINT = { A: '#4be36b', B: '#ff4b4b', X: '#4d9bff', Y: '#ffd84d' };

export default function GamepadStage(props) {
  const { pad } = useGamepad();
  const smooth = {};

  return (
    <HeroStage
      {...props}
      model="pad_xbox"
      shots={SHOTS}
      curve={(p) => plateau(p, 0.12, 0.34, 0.44, 0.6)}
      level={1.7}
      animate={(nodes, { t, dt }) => {
        const g = pad.current;
        const follow = (key, target, speed = 24) =>
          (smooth[key] = damp(smooth[key] ?? 0, target, speed, dt));
        for (const node of Object.values(nodes)) {
          const id = node.data.pad;
          if (!id) continue;
          const index = ORDER.indexOf(id);
          // Sans manette, un petit scénario montre que tout est mobile.
          const demo = !g && TINT[id] ? Math.max(0, Math.sin(t * 1.6 - index * 0.9)) ** 14 : 0;
          const value = Math.max(demo, g?.buttons[index]?.value ?? 0);
          const press = follow(id, value);
          if (id === 'LT' || id === 'RT') node.obj.rotation.x = -press * 0.35;
          else if (id === 'LB' || id === 'RB') node.obj.position.y -= press * 0.03;
          else node.obj.position.z -= press * 0.028;
          if (id.startsWith('stick')) {
            const o = id === 'stick_g' ? 0 : 2;
            const x = g ? deadzone(g.axes[o]) : Math.sin(t * 0.9 + o) * 0.5;
            const y = g ? deadzone(g.axes[o + 1]) : Math.cos(t * 1.1 + o) * 0.5;
            node.obj.rotation.y = follow(`${id}x`, x * 0.38);
            node.obj.rotation.x = follow(`${id}y`, y * 0.38);
          }
          if (id === 'croix') {
            const at = (i) => g?.buttons[i]?.value ?? 0;
            node.obj.rotation.x = follow('dy', (at(13) - at(12)) * 0.16);
            node.obj.rotation.y = follow('dx', (at(15) - at(14)) * 0.16);
          }
        }
      }}
    />
  );
}

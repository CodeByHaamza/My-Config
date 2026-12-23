import { useEffect, useRef } from 'react';
import { deadzone, useGamepad } from '../useGamepad.js';
import { decimal } from '@/shared/lib/format.js';

const LABELS = [
  'A',
  'B',
  'X',
  'Y',
  'LB',
  'RB',
  'LT',
  'RT',
  'Vue',
  'Menu',
  'L3',
  'R3',
  '↑',
  '↓',
  '←',
  '→',
];

function Stick({ dot, value, label }) {
  return (
    <div className="text-center">
      <div className="relative mx-auto h-36 w-36 rounded-full border-2 border-white/20 bg-black/40">
        <span className="absolute top-1/2 left-0 h-px w-full bg-white/10" />
        <span className="absolute top-0 left-1/2 h-full w-px bg-white/10" />
        <span
          ref={dot}
          className="absolute top-1/2 left-1/2 -mt-3 -ml-3 h-6 w-6 rounded-full bg-accent"
        />
      </div>
      <p className="mt-3 text-sm text-muted">{label}</p>
      <p ref={value} className="font-tech text-sm text-white">
        0,00 / 0,00
      </p>
    </div>
  );
}

const format = (n) => decimal(n, 2);

export default function GamepadLab() {
  const { pad, name } = useGamepad();
  const cells = useRef([]);
  const dotL = useRef(null);
  const dotR = useRef(null);
  const valueL = useRef(null);
  const valueR = useRef(null);

  useEffect(() => {
    if (!name) return undefined;
    const sticks = [
      [dotL, valueL],
      [dotR, valueR],
    ];
    let frame = 0;
    const tick = () => {
      const g = pad.current;
      if (g) {
        cells.current.forEach((cell, i) =>
          cell?.style.setProperty('--v', g.buttons[i]?.value ?? 0),
        );
        sticks.forEach(([dot, value], k) => {
          const [x, y] = [g.axes[k * 2] ?? 0, g.axes[k * 2 + 1] ?? 0];
          if (!dot.current) return;
          dot.current.style.transform = `translate(${deadzone(x) * 60}px, ${deadzone(y) * 60}px)`;
          value.current.textContent = `${format(x)} / ${format(y)}`;
        });
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [name, pad]);

  const rumble = () =>
    pad.current?.vibrationActuator
      ?.playEffect('dual-rumble', { duration: 450, strongMagnitude: 0.9, weakMagnitude: 0.6 })
      .catch(() => {});

  return (
    <div className="bg-panel p-6 sm:p-10">
      <p className="text-lg font-bold text-white" aria-live="polite">
        {name ? `Connectée : ${name}` : 'Aucune manette détectée'}
      </p>
      <p className="mt-1 text-sm text-muted">
        {name
          ? 'Appuie, pousse, lâche tout.'
          : 'Branche-la en USB ou en Bluetooth, puis appuie sur un bouton pour réveiller le navigateur.'}
      </p>
      <div
        className={`mt-8 grid items-center gap-10 transition-opacity lg:grid-cols-[auto_1fr_auto] ${name ? '' : 'opacity-40'}`}
      >
        <Stick dot={dotL} value={valueL} label="Joystick gauche" />
        <ul className="grid grid-cols-4 gap-2">
          {LABELS.map((label, i) => (
            <li
              key={label}
              ref={(el) => (cells.current[i] = el)}
              className="relative flex h-12 items-center justify-center overflow-hidden bg-white/[0.06] font-bold text-white"
            >
              <span className="absolute inset-0 origin-bottom scale-y-[var(--v,0)] bg-accent" />
              <span className="relative mix-blend-difference">{label}</span>
            </li>
          ))}
        </ul>
        <Stick dot={dotR} value={valueR} label="Joystick droit" />
      </div>
      {name && (
        <button
          type="button"
          onClick={rumble}
          className="mt-8 cursor-pointer bg-accent px-6 py-3 font-bold text-ink"
        >
          Faire vibrer
        </button>
      )}
    </div>
  );
}

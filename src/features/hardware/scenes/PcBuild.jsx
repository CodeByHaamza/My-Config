import { useCallback, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import PumpScreen from './PumpScreen.jsx';
import ExplodedModel from '@/shared/three/ExplodedModel.jsx';
import { stagger } from '@/shared/three/math.js';

// Montage complet du PC. Tous les modèles sont à l'échelle réelle (1 unité =
// 10 cm) : on les pose donc à leurs vraies cotes, comme dans le boîtier.
const basis = (x, y, z) =>
  new THREE.Quaternion().setFromRotationMatrix(
    new THREE.Matrix4().makeBasis(
      new THREE.Vector3(...x),
      new THREE.Vector3(...y),
      new THREE.Vector3(...z),
    ),
  );
const FLAT = basis([1, 0, 0], [0, 0, 1], [0, -1, 0]); // le dessus regarde la vitre
const STICKS = basis([0, 1, 0], [0, 0, 1], [1, 0, 0]);
const TURN = (deg) =>
  new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), (deg * Math.PI) / 180);
const STRAIGHT = new THREE.Quaternion();

// Repère : le centre de la carte mère. `from` : d'où la pièce arrive.
export const ON_BOARD = [
  {
    id: 'cpu',
    model: 'cpu_9950x3d',
    at: [-0.16, 0.76, 0.05],
    turn: FLAT,
    from: [-0.4, 0.5, 3.2],
    order: 0,
  },
  {
    id: 'ssd',
    model: 'ssd_990_evo_plus',
    at: [-0.2, 0.14, 0.05],
    turn: FLAT,
    from: [-2.6, -0.4, 1.8],
    order: 0.2,
  },
  {
    id: 'ram',
    model: 'ram_trident_z5',
    at: [0.716, 0.72, 0.2],
    turn: STICKS,
    scale: [1, 1, 1.3],
    from: [0.9, 1.2, 2.6],
    order: 0.42,
  },
  {
    id: 'watercooling',
    model: 'aio_ryuo4',
    only: /^(pompe|ecran|plaque|fixation)/,
    at: [-0.16, 0.88, -0.86],
    turn: STRAIGHT,
    from: [-0.8, 1.6, 3],
    order: 0.66,
  },
  {
    id: 'gpu',
    model: 'gpu_rtx5080',
    at: [0.42, -0.14, 0.82],
    turn: FLAT,
    from: [1.8, -1.8, 3.4],
    order: 1,
    spins: true,
  },
];

const BOARD = [-1.4, 0.36, -0.46];
const inCase = ({ at, ...part }) => ({ ...part, at: at.map((v, i) => v + BOARD[i]) });
const fan = (key, at, deg, from, order) => ({
  id: 'boitier',
  key,
  model: 'fan_140',
  at,
  turn: TURN(deg),
  from,
  order,
  spins: true,
});

export const IN_CASE = [
  { id: 'mobo', model: 'mobo_b850_aorus', at: BOARD, turn: STRAIGHT, from: [0, 0, 4], order: 0 },
  {
    id: 'alim',
    model: 'psu_strix_1000p',
    at: [-1.75, -1.76, 0.2],
    turn: TURN(90),
    from: [-3.2, -0.4, 1],
    order: 0.1,
  },
  {
    id: 'stockage',
    key: 'hdd',
    model: 'hdd_ironwolf',
    at: [1.25, -1.95, 0.3],
    turn: TURN(90),
    from: [2.6, -1, 2.4],
    order: 0.15,
  },
  ...ON_BOARD.map(inCase),
  {
    id: 'watercooling',
    key: 'radiateur',
    model: 'aio_ryuo4',
    only: /^(radiateur|ventilo)/,
    at: [-0.35, 1.98, -0.28],
    turn: FLAT,
    from: [0, 2.6, 0.6],
    order: 0.75,
    spins: true,
  },
  fan('avant1', [2.12, 1.48, 0.3], 90, [2.4, 0.6, 0], 0.5),
  fan('avant2', [2.12, 0.05, 0.3], 90, [2.8, 0, 0], 0.55),
  fan('avant3', [2.12, -1.38, 0.3], 90, [2.4, -0.6, 0], 0.6),
  fan('arriere', [-2.46, 1.3, 0.16], -90, [-2.2, 0.4, 0], 0.6),
];

function Part({ part, assemble, accent, onPick, onHover, hovered }) {
  const group = useRef(null);
  const glow = useRef(0);
  const [model, setModel] = useState(null);
  const { at, from, turn, order, only, spins } = part;

  const handleReady = useCallback(
    (loaded) => {
      setModel(loaded);
      if (!only) return;
      for (const node of Object.values(loaded.nodes)) node.obj.visible = only.test(node.name);
    },
    [only],
  );

  useFrame((_, delta) => {
    const t = stagger(assemble(), order, 1.1);
    const away = 1 - t;
    group.current.visible = t > 0.001;
    group.current.position.set(
      at[0] + from[0] * away,
      at[1] + from[1] * away + Math.sin(away * Math.PI) * 0.25,
      at[2] + from[2] * away,
    );
    group.current.rotation.set(away * 0.7, away * -1.1, away * 0.35);
    const goal = hovered ? 1 : 0;
    glow.current += (goal - glow.current) * Math.min(1, delta * 9);
    group.current.scale.setScalar(1 + glow.current * 0.035);
  });

  const events = onPick && {
    onClick: (event) => {
      event.stopPropagation();
      onPick(part.id);
    },
    onPointerOver: (event) => {
      event.stopPropagation();
      onHover?.(part.id);
    },
    onPointerOut: () => onHover?.(null),
  };

  return (
    <group ref={group} {...events}>
      <group quaternion={turn} scale={part.scale ?? 1}>
        <ExplodedModel
          name={part.model}
          accent={accent}
          spin={spins ? 1.4 : 0}
          onReady={handleReady}
        />
        {only?.test('ecran') && <PumpScreen loaded={model} accent="#3dcbff" />}
      </group>
    </group>
  );
}

// Les deux durites, entre le bloc pompe et le bout du radiateur.
function Hoses({ assemble }) {
  const group = useRef(null);
  const tubes = useMemo(
    () =>
      [0, 1].map((k) => {
        const s = k * 0.24;
        const curve = new THREE.CatmullRomCurve3(
          [
            [-1.67 + s, 1.72, 0.32],
            [-1.6 + s, 1.98 - s * 0.2, 0.72],
            [-0.6 + s, 1.75 - s * 0.6, 1.0],
            [0.9 + s * 0.4, 1.6 - s * 0.5, 0.95],
            [1.42, 1.72, 0.52 - s],
            [1.48, 1.9, 0.52 - s],
          ].map((p) => new THREE.Vector3(...p)),
        );
        return new THREE.TubeGeometry(curve, 48, 0.062, 12);
      }),
    [],
  );
  useFrame(() => {
    const t = stagger(assemble(), 0.85, 1.1);
    group.current.visible = t > 0.6;
    for (const child of group.current.children) {
      child.geometry.setDrawRange(0, Math.floor(((t - 0.6) / 0.4) * child.geometry.index.count));
    }
  });
  return (
    <group ref={group}>
      {tubes.map((geometry, i) => (
        <mesh key={i} geometry={geometry}>
          <meshStandardMaterial color="#0b0c0e" roughness={0.6} />
        </mesh>
      ))}
    </group>
  );
}

const full = () => 1;

export default function PcBuild({
  parts = IN_CASE,
  assemble = full,
  accent,
  hoses = true,
  onPick,
  onHover,
  hovered,
}) {
  return (
    <group>
      {parts.map((part) => (
        <Part
          key={part.key ?? part.id}
          part={part}
          assemble={assemble}
          accent={accent}
          onPick={onPick}
          onHover={onHover}
          hovered={hovered === part.id}
        />
      ))}
      {hoses && <Hoses assemble={assemble} />}
    </group>
  );
}

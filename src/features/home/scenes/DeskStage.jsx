import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { MeshReflectorMaterial, RoundedBox } from '@react-three/drei';
import Stage from '@/shared/three/Stage.jsx';
import Rig from '@/shared/three/Rig.jsx';
import ExplodedModel from '@/shared/three/ExplodedModel.jsx';
import PcBuild from '@/features/hardware/scenes/PcBuild.jsx';
import { GAMES } from '@/shared/siteMap.js';
import { drawCode, drawGames, makeScreen } from './screens.js';

// Le bureau en entier, à l'échelle (1 unité = 10 cm).
const SHOTS = [
  { at: 0, az: -14, el: 11, zoom: 1.12, x: 0.6, y: 0.1, shift: 0.0, lift: 0.12 },
  { at: 0.2, az: 24, el: 9, zoom: 2.05, x: 7.9, y: 0.1, z: 0, shift: 0.16 },
  { at: 0.32, az: 20, el: 9, zoom: 2.15, x: 7.9, y: 0.1, z: 0, shift: 0.16 },
  { at: 0.46, az: -10, el: 40, zoom: 2.5, x: 0.4, y: -2.3, z: 2.4, shift: 0.17 },
  { at: 0.58, az: 6, el: 38, zoom: 2.55, x: 0.4, y: -2.3, z: 2.4, shift: 0.17 },
  { at: 0.7, az: 8, el: 3, zoom: 2.2, x: -3.1, y: 1.0, z: 0, shift: 0.14 },
  { at: 0.8, az: 14, el: 3, zoom: 2.25, x: -3.1, y: 1.0, z: 0, shift: 0.14 },
  { at: 0.91, az: -8, el: 3, zoom: 2.2, x: 3.1, y: 1.0, z: 0, shift: 0.14 },
  { at: 1, az: -12, el: 4, zoom: 2.25, x: 3.1, y: 1.0, z: 0, shift: 0.14 },
];

// Pose un modèle sur le bureau, quelle que soit la hauteur de son origine.
function Placed({ name, at, turn = 0, accent, onPick, animate, onReady, spin = 0 }) {
  const [floor, setFloor] = useState(0);
  const handleReady = useCallback(
    (model) => {
      setFloor(model.bounds.closed.floor);
      onReady?.(model);
    },
    [onReady],
  );
  return (
    <group position={[at[0], at[1] - floor, at[2]]} rotation-y={(turn * Math.PI) / 180}>
      <Clickable onPick={onPick}>
        <ExplodedModel
          name={name}
          accent={accent}
          spin={spin}
          animate={animate}
          onReady={handleReady}
        />
      </Clickable>
    </group>
  );
}

function Clickable({ onPick, children }) {
  return (
    <group
      onClick={(event) => {
        event.stopPropagation();
        onPick?.();
      }}
      onPointerOver={(event) => {
        event.stopPropagation();
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        document.body.style.cursor = '';
      }}
    >
      {children}
    </group>
  );
}

function Monitor({ at, turn, onPick, draw }) {
  const [model, setModel] = useState(null);
  const screen = useMemo(() => makeScreen(), []);
  const last = useRef(-1);

  useEffect(() => {
    const node = model?.nodes.ecran;
    if (!node) return undefined;
    const plane = new THREE.Mesh(
      new THREE.PlaneGeometry(5.97, 3.36),
      new THREE.MeshBasicMaterial({ map: screen.texture, toneMapped: false }),
    );
    plane.position.z = 0.01;
    node.obj.add(plane);
    return () => {
      node.obj.remove(plane);
      plane.geometry.dispose();
      plane.material.dispose();
    };
  }, [model, screen]);

  useFrame(({ clock }) => {
    if (clock.elapsedTime - last.current < 1 / 30) return;
    last.current = clock.elapsedTime;
    draw(screen.ctx, clock.elapsedTime);
    screen.texture.needsUpdate = true;
  });

  return (
    <Placed
      name="monitor_red_eagle"
      at={at}
      turn={turn}
      accent="#ff4b4b"
      onPick={onPick}
      onReady={setModel}
    />
  );
}

const tint = new THREE.Color();

// Vague de couleur lente sur le rétroéclairage du clavier et de la souris.
const breathe = (nodes, { t }) => {
  for (const node of Object.values(nodes)) {
    if (!node.mats.led) continue;
    tint.setHSL((0.86 + Math.sin(t * 0.25) * 0.12) % 1, 1, 0.55);
    node.mats.led.emissive.copy(tint);
    node.mats.led.emissiveIntensity = 1.1;
  }
};

export default function DeskStage({ progress, accent, onPick }) {
  const bounds = useRef({
    closed: { center: new THREE.Vector3(0, 2.6, 0), radius: 8.2 },
    exploded: { center: new THREE.Vector3(0, 2.6, 0), radius: 8.2 },
  });
  const images = useMemo(
    () =>
      GAMES.map(({ hero }) => {
        const image = new Image();
        image.crossOrigin = 'anonymous';
        image.src = hero;
        return image;
      }),
    [],
  );
  const games = useCallback((ctx, t) => drawGames(ctx, t, images), [images]);
  const go = (path) => () => onPick(path);

  return (
    <Stage
      accent={accent}
      accent2="#4db8ff"
      level={1.25}
      bloom={0.7}
      rims={0.25}
      label="Mon bureau en 3D : deux écrans, clavier, souris, manette et tour"
    >
      <Rig shots={SHOTS} progress={progress} bounds={bounds} />
      <group position={[-1.2, 0, 0]}>
        {/* Plateau, avec de vrais reflets */}
        <RoundedBox args={[21, 0.4, 8.2]} radius={0.12} position={[1.2, -0.21, 0.6]}>
          <meshStandardMaterial color="#0d0e11" roughness={0.6} />
        </RoundedBox>
        <mesh rotation-x={-Math.PI / 2} position={[1.2, 0.0, 0.6]}>
          <planeGeometry args={[20.8, 8]} />
          <MeshReflectorMaterial
            resolution={768}
            mirror={0.55}
            mixBlur={1.2}
            mixStrength={9}
            blur={[260, 90]}
            depthScale={0.6}
            minDepthThreshold={0.4}
            maxDepthThreshold={1.4}
            color="#101115"
            metalness={0.55}
            roughness={0.7}
          />
        </mesh>
        <Monitor at={[-3.15, 0, -1.3]} turn={11} onPick={go('/jeux')} draw={games} />
        <Monitor at={[3.15, 0, -1.3]} turn={-11} onPick={go('/logiciels')} draw={drawCode} />
        {/* Tapis The G-Lab Barium, 90 x 40 cm */}
        <RoundedBox args={[9, 0.04, 4]} radius={0.02} position={[1.1, 0.025, 2.4]}>
          <meshStandardMaterial color="#08090b" roughness={0.95} />
        </RoundedBox>
        <Placed
          name="kb_azoth_96"
          at={[0, 0.05, 2.3]}
          accent="#ff4fc8"
          animate={breathe}
          onPick={go('/peripheriques/clavier')}
        />
        <Placed
          name="mouse_g502x"
          at={[3.7, 0.05, 2.5]}
          turn={-4}
          accent="#4db8ff"
          animate={breathe}
          onPick={go('/peripheriques/souris')}
        />
        <group position={[-3.9, 0.62, 2.6]} rotation={[-1.15, 0, 0.35]}>
          <Clickable onPick={go('/peripheriques/manette')}>
            <ExplodedModel name="pad_xbox" accent="#4be36b" spin={0} />
          </Clickable>
        </group>
        <group position={[9.1, 2.56, 0.2]} rotation-y={-0.16}>
          <Clickable onPick={go('/composants')}>
            <ExplodedModel name="case_shadow_base" accent={accent} />
            <PcBuild accent={accent} />
          </Clickable>
        </group>
      </group>
    </Stage>
  );
}

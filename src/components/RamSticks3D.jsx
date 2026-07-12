import { useCallback, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js';

// Barrettes DDR5 RGB stylisées en primitives (pas de modèle figé : le bandeau
// doit être recolorable en direct par le customiseur). `effect` et `color`
// pilotent l'éclairage. prefers-reduced-motion → état figé et coloré.
const SEG = 10; // segments LED par barrette
const INTRO_DURATION = 1.2;

function Stick({ stickId, offsetX, offsetZ, registerSegment }) {
  const segX = (i) => -1.05 + (i / (SEG - 1)) * 2.1;
  return (
    <group position={[offsetX, 0, offsetZ]}>
      {/* PCB */}
      <mesh>
        <boxGeometry args={[2.6, 1.15, 0.1]} />
        <meshStandardMaterial color="#0c1512" metalness={0.4} roughness={0.6} />
      </mesh>
      {/* Dissipateur */}
      <mesh position={[0, -0.08, 0.02]}>
        <boxGeometry args={[2.5, 0.92, 0.18]} />
        <meshStandardMaterial color="#1a1d24" metalness={0.85} roughness={0.35} />
      </mesh>
      {/* Motif sur le dissipateur */}
      <mesh position={[0, -0.08, 0.12]}>
        <boxGeometry args={[2.1, 0.5, 0.02]} />
        <meshStandardMaterial color="#23272f" metalness={0.9} roughness={0.4} />
      </mesh>
      {/* Diffuseur RGB (haut) */}
      <mesh position={[0, 0.52, 0.02]}>
        <boxGeometry args={[2.4, 0.16, 0.2]} />
        <meshStandardMaterial color="#050608" roughness={0.3} />
      </mesh>
      {/* Segments LED */}
      {Array.from({ length: SEG }, (_, i) => (
        <mesh key={i} position={[segX(i), 0.52, 0.12]}>
          <boxGeometry args={[0.19, 0.13, 0.06]} />
          <meshStandardMaterial
            ref={(mat) => registerSegment(mat, stickId * SEG + i)}
            toneMapped={false}
            emissiveIntensity={1.4}
          />
        </mesh>
      ))}
    </group>
  );
}

function Sticks({ effect, color, reducedMotion }) {
  const introRef = useRef();
  const startTime = useRef(null);
  // Map clé unique → matériau de segment. Peuplée par les ref-callbacks (après
  // commit), pas pendant le render → pas de reset en render.
  const segments = useRef(new Map());
  const tmp = useMemo(() => new THREE.Color(), []);
  const base = useMemo(() => new THREE.Color(), []);

  const registerSegment = useCallback((mat, key) => {
    if (mat) segments.current.set(key, mat);
    else segments.current.delete(key);
  }, []);

  useFrame(({ clock }) => {
    const t = reducedMotion ? 0 : clock.elapsedTime;
    base.set(color);

    for (const [key, mat] of segments.current) {
      const seg = key % SEG;
      let intensity = 1;
      if (effect === 'rainbow') {
        tmp.setHSL((t * 0.15 + seg / SEG) % 1, 0.9, 0.55);
      } else if (effect === 'wave') {
        const phase = (t * 0.9 - seg / SEG + 1) % 1;
        intensity = 0.2 + 0.8 * Math.max(0, Math.cos(phase * Math.PI * 2));
        tmp.setHSL((t * 0.1 + seg / SEG) % 1, 0.9, 0.55);
      } else if (effect === 'breathing') {
        intensity = reducedMotion ? 1 : 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(t * 2));
        tmp.copy(base);
      } else {
        tmp.copy(base); // statique
      }
      mat.color.copy(tmp);
      mat.emissive.copy(tmp);
      mat.emissiveIntensity = 1.5 * intensity;
    }

    // Animation d'entrée (montée + zoom).
    if (!reducedMotion && introRef.current) {
      if (startTime.current === null) startTime.current = clock.elapsedTime;
      const p = Math.min((clock.elapsedTime - startTime.current) / INTRO_DURATION, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      introRef.current.scale.setScalar(0.7 + 0.3 * eased);
      introRef.current.position.y = -0.5 * (1 - eased);
    }
  });

  return (
    <group rotation={[0.12, -0.5, 0]}>
      <group ref={introRef}>
        <Stick stickId={0} offsetX={-0.18} offsetZ={0.22} registerSegment={registerSegment} />
        <Stick stickId={1} offsetX={0.18} offsetZ={-0.22} registerSegment={registerSegment} />
      </group>
    </group>
  );
}

export default function RamSticks3D({ effect = 'rainbow', color = '#ff0080' }) {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <div
      data-testid="ram-sticks-3d"
      className="h-full w-full"
      role="img"
      aria-label="Deux barrettes de mémoire DDR5 G.Skill Trident Z5 RGB, éclairage animé"
    >
      <Canvas camera={{ position: [0, 0.4, 4.2], fov: 45 }} dpr={[1, 2]}>
        <ambientLight intensity={1.1} />
        <directionalLight position={[3, 5, 5]} intensity={1.6} />
        <pointLight position={[-4, 2, 4]} intensity={30} color="#40e0d0" />
        <Sticks effect={effect} color={color} reducedMotion={reducedMotion} />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate={!reducedMotion}
          autoRotateSpeed={1.2}
        />
      </Canvas>
    </div>
  );
}

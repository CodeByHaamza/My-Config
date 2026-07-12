import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, useGLTF } from '@react-three/drei';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js';

// Modèle réel : NVIDIA GeForce RTX 3090 (Sketchfab, .glb dans
// public/assets/models/). Pas de RTX 5080 publié — la 3090 est la carte de la
// même famille qui rend le mieux (voir docs/3d-models.md). Le modèle est
// auto-centré et mis à l'échelle à partir de sa bounding box.
const MODEL_URL = '/assets/models/gpu_rtx3090.glb';
const TARGET_SIZE = 4.6;

// Durée de l'animation d'entrée du modèle (montée + zoom + balayage).
const INTRO_DURATION = 1.4;

function GpuMesh({ reducedMotion }) {
  const { scene } = useGLTF(MODEL_URL);
  const introRef = useRef();
  const startTime = useRef(null);

  useMemo(() => {
    const box = new THREE.Box3().setFromObject(scene);
    const size = box.getSize(new THREE.Vector3());
    const scale = TARGET_SIZE / Math.max(size.x, size.y, size.z);
    scene.scale.setScalar(scale);
    box.setFromObject(scene);
    const center = box.getCenter(new THREE.Vector3());
    scene.position.sub(center);
  }, [scene]);

  useFrame(({ clock }) => {
    if (reducedMotion || !introRef.current) return;
    if (startTime.current === null) startTime.current = clock.elapsedTime;
    const t = Math.min((clock.elapsedTime - startTime.current) / INTRO_DURATION, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    introRef.current.scale.setScalar(0.55 + 0.45 * eased);
    introRef.current.position.y = -0.8 * (1 - eased);
    introRef.current.rotation.y = 1.1 * (1 - eased);
  });

  return (
    <group rotation={[0.15, -0.5, 0]}>
      <group ref={introRef} scale={reducedMotion ? 1 : 0.55}>
        <primitive object={scene} />
      </group>
    </group>
  );
}

export default function GpuModel3D() {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <div
      data-testid="gpu-model-3d"
      className="h-full w-full"
      role="img"
      aria-label="Modèle 3D de la carte graphique GeForce RTX (série haut de gamme NVIDIA), rotative — la RTX 5080 GAMING OC partage la même silhouette triple ventilateur"
    >
      <Canvas camera={{ position: [0, 0.6, 3.7], fov: 45 }} dpr={[1, 2]}>
        <ambientLight intensity={0.9} />
        <directionalLight position={[4, 6, 5]} intensity={2} />
        <directionalLight position={[-4, -2, -5]} intensity={0.6} />
        <pointLight position={[-4, 2, 4]} intensity={50} color="#ff0080" />
        <pointLight position={[4, -2, 4]} intensity={50} color="#40e0d0" />
        <GpuMesh reducedMotion={reducedMotion} />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate={!reducedMotion}
          autoRotateSpeed={1.5}
        />
      </Canvas>
    </div>
  );
}

useGLTF.preload(MODEL_URL);

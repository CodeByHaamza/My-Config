import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, useGLTF } from '@react-three/drei';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js';

// Modèle réel : AMD Ryzen 9 9950X3D (Sketchfab, match exact, .glb dans
// public/assets/models/). Auto-centré et mis à l'échelle via sa bounding box.
const MODEL_URL = '/assets/models/cpu_ryzen9_9950x3d.glb';
const TARGET_SIZE = 3.4;
const INTRO_DURATION = 1.4;

function CpuMesh({ reducedMotion }) {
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
    <group rotation={[0.2, -0.4, 0]}>
      <group ref={introRef} scale={reducedMotion ? 1 : 0.55}>
        <primitive object={scene} />
      </group>
    </group>
  );
}

export default function CpuModel3D() {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <div
      data-testid="cpu-model-3d"
      className="h-full w-full"
      role="img"
      aria-label="Modèle 3D du processeur AMD Ryzen 9 9950X3D, rotatif"
    >
      <Canvas camera={{ position: [0, 1.2, 3.6], fov: 45 }} dpr={[1, 2]}>
        <ambientLight intensity={2.1} />
        <hemisphereLight intensity={1.2} color="#ffffff" groundColor="#334155" />
        <directionalLight position={[2, 8, 4]} intensity={3.4} />
        <directionalLight position={[-4, 3, -2]} intensity={1.6} />
        <directionalLight position={[0, 2, 6]} intensity={1.4} />
        <pointLight position={[-4, 3, 4]} intensity={60} color="#ff0080" />
        <pointLight position={[4, 2, 4]} intensity={60} color="#40e0d0" />
        <CpuMesh reducedMotion={reducedMotion} />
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

import { useLayoutEffect, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, useGLTF } from '@react-three/drei';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js';

// Modèle du watercooling (AIO triple ventilateur RGB, Sketchfab/Meshy). Comme
// pour la RAM : normalisation (recentrage + échelle) en useLayoutEffect une fois
// monté, et matériaux forcés opaques (les exports FBX/Meshy passent parfois en
// alphaMode BLEND avec alpha ~0 → invisibles).
const MODEL_URL = '/assets/models/watercooling_rog_ryuo.glb';
const TARGET_SIZE = 4.2;

function WcMesh({ reducedMotion }) {
  const { scene } = useGLTF(MODEL_URL);
  const spinRef = useRef();
  const fitRef = useRef();

  useLayoutEffect(() => {
    scene.traverse((obj) => {
      if (!obj.isMesh) return;
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      for (const mat of mats) {
        if (!mat) continue;
        mat.transparent = false;
        mat.depthWrite = true;
        mat.opacity = 1;
        mat.side = THREE.DoubleSide;
        mat.needsUpdate = true;
      }
      if (obj.geometry && !obj.geometry.boundingBox) obj.geometry.computeBoundingBox();
    });

    const group = fitRef.current;
    if (!group) return;
    group.position.set(0, 0, 0);
    group.scale.setScalar(1);
    group.updateWorldMatrix(true, true);
    const box = new THREE.Box3().setFromObject(group);
    const size = box.getSize(new THREE.Vector3());
    const maxDim = Math.max(size.x, size.y, size.z);
    if (maxDim > 0 && Number.isFinite(maxDim)) {
      group.scale.setScalar(TARGET_SIZE / maxDim);
      group.updateWorldMatrix(true, true);
      const box2 = new THREE.Box3().setFromObject(group);
      const center = box2.getCenter(new THREE.Vector3());
      group.position.sub(center);
    }
  }, [scene]);

  useFrame((_, delta) => {
    if (!reducedMotion && spinRef.current) spinRef.current.rotation.y += delta * 0.4;
  });

  return (
    <group ref={spinRef}>
      <group ref={fitRef}>
        <primitive object={scene} />
      </group>
    </group>
  );
}

export default function WaterCoolingModel3D() {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <div
      data-testid="wc-model-3d"
      className="h-full w-full"
      role="img"
      aria-label="Modèle 3D du watercooling AIO 360 mm à triple ventilateur RGB, rotatif"
    >
      <Canvas camera={{ position: [0, 0.6, 6], fov: 45 }} dpr={[1, 2]}>
        <ambientLight intensity={1.8} />
        <hemisphereLight intensity={1.1} color="#ffffff" groundColor="#334155" />
        <directionalLight position={[3, 6, 5]} intensity={2.4} />
        <directionalLight position={[-4, 2, -2]} intensity={1.2} />
        <pointLight position={[-4, 2, 4]} intensity={40} color="#ff0080" />
        <pointLight position={[4, 1, 4]} intensity={40} color="#40e0d0" />
        <WcMesh reducedMotion={reducedMotion} />
        <OrbitControls
          makeDefault
          enableZoom={false}
          enablePan={false}
          autoRotate={!reducedMotion}
          autoRotateSpeed={1.2}
        />
      </Canvas>
    </div>
  );
}

useGLTF.preload(MODEL_URL);

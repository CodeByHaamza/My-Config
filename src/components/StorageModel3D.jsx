import { useLayoutEffect, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, useGLTF } from '@react-three/drei';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js';
import { storageDevices } from '../data/storage.js';

// Visionneuse des modèles de stockage (SSD NVMe / disque dur) — le hero de la
// page bascule entre les deux. Normalisation robuste habituelle (bbox en
// useLayoutEffect + matériaux forcés opaques).
function DeviceMesh({ url, targetSize, reducedMotion }) {
  const { scene } = useGLTF(url);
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
      group.scale.setScalar(targetSize / maxDim);
      group.updateWorldMatrix(true, true);
      const box2 = new THREE.Box3().setFromObject(group);
      const center = box2.getCenter(new THREE.Vector3());
      group.position.sub(center);
    }
  }, [scene, targetSize]);

  useFrame((_, delta) => {
    if (!reducedMotion && spinRef.current) spinRef.current.rotation.y += delta * 0.5;
  });

  return (
    <group ref={spinRef} rotation={[0.25, 0, 0]}>
      <group ref={fitRef}>
        <primitive object={scene} />
      </group>
    </group>
  );
}

export default function StorageModel3D({ device }) {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <div
      data-testid="storage-model-3d"
      className="h-full w-full"
      role="img"
      aria-label={
        device.id === 'ssd'
          ? 'Modèle 3D du SSD NVMe M.2 Samsung 990, rotatif'
          : "Modèle 3D d'un disque dur 3,5 pouces, rotatif"
      }
    >
      <Canvas camera={{ position: [0, 0.8, 5.5], fov: 45 }} dpr={[1, 2]}>
        <ambientLight intensity={1.8} />
        <hemisphereLight intensity={1.1} color="#ffffff" groundColor="#334155" />
        <directionalLight position={[3, 6, 5]} intensity={2.4} />
        <directionalLight position={[-4, 2, -2]} intensity={1.2} />
        <pointLight position={[-4, 2, 4]} intensity={40} color="#ff0080" />
        <pointLight position={[4, 1, 4]} intensity={40} color="#40e0d0" />
        <DeviceMesh
          key={device.id}
          url={device.model}
          targetSize={device.targetSize}
          reducedMotion={reducedMotion}
        />
        <OrbitControls makeDefault enableZoom={false} enablePan={false} />
      </Canvas>
    </div>
  );
}

for (const d of storageDevices) useGLTF.preload(d.model);

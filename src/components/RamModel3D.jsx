import { useLayoutEffect, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, useGLTF } from '@react-three/drei';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js';

// Modèle réel affiché dans le hero de la page RAM : G.Skill Trident Z RGB
// (Sketchfab, converti .fbx → .glb). Approximation DDR4 de notre Trident Z5
// DDR5 — même gamme visuelle. Affichage seul (le customiseur RGB utilise les
// barrettes stylisées maison, recolorables). Licence CC BY-NC-ND, voir CREDITS.
const MODEL_URL = '/assets/models/ram_trident_z.glb';
const TARGET_SIZE = 4;

function RamMesh({ reducedMotion }) {
  const { scene } = useGLTF(MODEL_URL);
  const spinRef = useRef();
  const fitRef = useRef();

  // Mesure/normalisation APRÈS montage (matrices monde valides) : la conversion
  // FBX laisse tous les matériaux en alphaMode BLEND avec un alpha ~0 (invisible)
  // et une géométrie minuscule à de gros transforms. On force l'opacité, puis on
  // recentre + met à l'échelle sur la vraie bounding box monde.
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
      const s = TARGET_SIZE / maxDim;
      group.scale.setScalar(s);
      group.updateWorldMatrix(true, true);
      const box2 = new THREE.Box3().setFromObject(group);
      const center = box2.getCenter(new THREE.Vector3());
      group.position.sub(center);
    }
  }, [scene]);

  useFrame((_, delta) => {
    if (!reducedMotion && spinRef.current) spinRef.current.rotation.y += delta * 0.5;
  });

  return (
    <group ref={spinRef}>
      <group ref={fitRef}>
        <primitive object={scene} />
      </group>
    </group>
  );
}

export default function RamModel3D() {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <div
      data-testid="ram-model-3d"
      className="h-full w-full"
      role="img"
      aria-label="Modèle 3D d'une barrette de mémoire G.Skill Trident Z RGB, rotative"
    >
      <Canvas camera={{ position: [0, 0.8, 6.5], fov: 45 }} dpr={[1, 2]}>
        <ambientLight intensity={2} />
        <hemisphereLight intensity={1.2} color="#ffffff" groundColor="#334155" />
        <directionalLight position={[3, 6, 5]} intensity={2.6} />
        <directionalLight position={[-4, 2, -2]} intensity={1.4} />
        <pointLight position={[-4, 2, 4]} intensity={40} color="#ff0080" />
        <pointLight position={[4, 1, 4]} intensity={40} color="#40e0d0" />
        <RamMesh reducedMotion={reducedMotion} />
        <OrbitControls makeDefault enableZoom={false} enablePan={false} />
      </Canvas>
    </div>
  );
}

useGLTF.preload(MODEL_URL);

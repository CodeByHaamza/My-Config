import { useLayoutEffect, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, useGLTF } from '@react-three/drei';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js';

// Visionneuse .glb commune à toutes les pages composant. Regroupe tout ce que
// les viewers individuels dupliquaient :
// - décodeur Draco auto-hébergé (public/draco/, pas de CDN) — les modèles sont
//   compressés Draco + textures WebP via gltf-transform ;
// - normalisation robuste : matériaux forcés opaques (exports FBX/Meshy en
//   alphaMode BLEND avec alpha ~0 → invisibles) et recentrage/mise à l'échelle
//   sur la bbox monde, calculée en useLayoutEffect (matrices valides) ;
// - animation d'entrée (montée + zoom + balayage) puis rotation continue ;
// - éclairage studio + accents RGB du thème.
useGLTF.setDecoderPath('/draco/');

const INTRO_DURATION = 1.3;

function FittedModel({ url, targetSize, spinSpeed, tilt, reducedMotion }) {
  const { scene } = useGLTF(url);
  const spinRef = useRef();
  const fitRef = useRef();
  const startTime = useRef(null);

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

  useFrame(({ clock }, delta) => {
    if (reducedMotion) return;
    if (spinRef.current) spinRef.current.rotation.y += delta * spinSpeed;
    // Entrée : montée + zoom + léger balayage, par-dessus la rotation continue.
    if (startTime.current === null) startTime.current = clock.elapsedTime;
    const t = Math.min((clock.elapsedTime - startTime.current) / INTRO_DURATION, 1);
    if (t < 1 && spinRef.current) {
      const eased = 1 - Math.pow(1 - t, 3);
      spinRef.current.scale.setScalar(0.6 + 0.4 * eased);
      spinRef.current.position.y = -0.6 * (1 - eased);
    } else if (spinRef.current && t >= 1) {
      spinRef.current.scale.setScalar(1);
      spinRef.current.position.y = 0;
    }
  });

  return (
    <group rotation={tilt}>
      <group ref={spinRef} scale={reducedMotion ? 1 : 0.6}>
        <group ref={fitRef}>
          <primitive object={scene} />
        </group>
      </group>
    </group>
  );
}

export default function ModelViewer3D({
  url,
  targetSize = 4,
  spinSpeed = 0.5,
  tilt = [0.15, -0.4, 0],
  cameraPosition = [0, 0.7, 5.2],
  lightBoost = 1,
  testId = 'model-3d',
  ariaLabel = 'Modèle 3D rotatif',
}) {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <div data-testid={testId} className="h-full w-full" role="img" aria-label={ariaLabel}>
      <Canvas camera={{ position: cameraPosition, fov: 45 }} dpr={[1, 2]}>
        <ambientLight intensity={1.6 * lightBoost} />
        <hemisphereLight intensity={1 * lightBoost} color="#ffffff" groundColor="#334155" />
        <directionalLight position={[3, 6, 5]} intensity={2.4 * lightBoost} />
        <directionalLight position={[-4, 2, -2]} intensity={1.1 * lightBoost} />
        <directionalLight position={[0, -3, 4]} intensity={0.6 * lightBoost} />
        <pointLight position={[-4, 2, 4]} intensity={45} color="#ff0080" />
        <pointLight position={[4, 1, 4]} intensity={45} color="#40e0d0" />
        <FittedModel
          key={url}
          url={url}
          targetSize={targetSize}
          spinSpeed={spinSpeed}
          tilt={tilt}
          reducedMotion={reducedMotion}
        />
        <OrbitControls makeDefault enableZoom={false} enablePan={false} target={[0, 0, 0]} />
      </Canvas>
    </div>
  );
}

export function preloadModel(url) {
  useGLTF.preload(url);
}

import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';

// Le mot géant derrière la pièce. Il vit dans la scène (et non en HTML) pour
// que la pièce passe vraiment devant.
export default function GhostWord({ text, color, bounds, progress }) {
  const mesh = useRef(null);
  const { camera } = useThree();
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 2048;
    canvas.height = 640;
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, []);

  useEffect(() => {
    let alive = true;
    const font = `800 480px "Archivo Variable"`;
    document.fonts.load(font, text).then(() => {
      if (!alive) return;
      const canvas = texture.image;
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.font = font;
      ctx.fontStretch = 'expanded';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const width = ctx.measureText(text).width;
      const k = Math.min(1.5, 1960 / width);
      ctx.setTransform(k, 0, 0, Math.min(k, 1.15), 1024, 330);
      ctx.strokeStyle = color;
      ctx.lineWidth = 3 / k;
      ctx.strokeText(text, 0, 0);
      texture.needsUpdate = true;
    });
    return () => {
      alive = false;
    };
  }, [text, color, texture]);

  useEffect(() => () => texture.dispose(), [texture]);

  useFrame(() => {
    const b = bounds.current;
    if (!b || !mesh.current) return;
    // Toujours face caméra, au fond, et assez large pour déborder du cadre.
    const depth = b.closed.radius * 2.4;
    const dir = camera.getWorldDirection(new THREE.Vector3());
    mesh.current.position.copy(b.closed.center).addScaledVector(dir, depth);
    mesh.current.quaternion.copy(camera.quaternion);
    const dist = camera.position.distanceTo(mesh.current.position);
    const h = 2 * dist * Math.tan((camera.fov / 2) * (Math.PI / 180));
    const w = h * camera.aspect * 1.05;
    mesh.current.scale.set(w, w * 0.3125, 1);
    mesh.current.position.addScaledVector(
      new THREE.Vector3(1, 0, 0).applyQuaternion(camera.quaternion),
      -progress.get() * w * 0.16,
    );
    mesh.current.material.opacity = 0.42 * (1 - progress.get() * 0.7);
  });

  return (
    <mesh ref={mesh} renderOrder={-10}>
      <planeGeometry />
      <meshBasicMaterial map={texture} transparent depthWrite={false} toneMapped={false} />
    </mesh>
  );
}

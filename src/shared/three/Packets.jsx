import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';

// Grains de lumière qui parcourent des trajets : données, courant, liquide, air.
// Un trajet est soit { from, to, arc }, soit { points: [...] } (courbe lissée).
export default function Packets({
  lanes,
  color,
  colors,
  count = 40,
  size = 0.02,
  speed = 0.5,
  level,
  jitter = 0,
  stretch = 1,
}) {
  const mesh = useRef(null);
  const { curves, seeds, dummy, tints } = useMemo(() => {
    const built = lanes.map(({ from, to, arc = 0, points }) => {
      if (points) return new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)));
      const a = new THREE.Vector3(...from);
      const b = new THREE.Vector3(...to);
      const middle = a.clone().lerp(b, 0.5);
      middle.y += arc;
      return new THREE.QuadraticBezierCurve3(a, middle, b);
    });
    let s = 11;
    const random = () => (s = (s * 16807) % 2147483647) / 2147483647;
    return {
      curves: built,
      dummy: new THREE.Object3D(),
      tints: (colors ?? [color]).map((c) => new THREE.Color(c).multiplyScalar(2.6)),
      seeds: Array.from({ length: count * lanes.length }, (_, i) => ({
        lane: i % lanes.length,
        phase: random(),
        rate: 0.7 + random() * 0.6,
        off: [random() - 0.5, random() - 0.5, random() - 0.5],
      })),
    };
  }, [lanes, count, color, colors]);

  useFrame(({ clock }) => {
    if (!mesh.current) return;
    const amount = level ? level() : 1;
    mesh.current.visible = amount > 0.001;
    if (!mesh.current.visible) return;
    const t = clock.elapsedTime * speed;
    seeds.forEach((seed, i) => {
      const u = (seed.phase + t * seed.rate) % 1;
      const curve = curves[seed.lane];
      curve.getPoint(u, dummy.position);
      dummy.position.x += seed.off[0] * jitter;
      dummy.position.y += seed.off[1] * jitter;
      dummy.position.z += seed.off[2] * jitter;
      const s = size * amount * Math.sin(Math.PI * u) ** 0.4;
      if (stretch !== 1)
        dummy.lookAt(
          curve
            .getPoint(Math.min(1, u + 0.02))
            .add(dummy.position)
            .sub(curve.getPoint(u)),
        );
      dummy.scale.set(s, s, s * stretch);
      dummy.updateMatrix();
      mesh.current.setMatrixAt(i, dummy.matrix);
      if (!mesh.current.userData.painted)
        mesh.current.setColorAt(i, tints[seed.lane % tints.length]);
    });
    if (!mesh.current.userData.painted) {
      mesh.current.instanceColor.needsUpdate = true;
      mesh.current.userData.painted = true;
    }
    mesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, seeds.length]} frustumCulled={false}>
      <sphereGeometry args={[1, 8, 6]} />
      <meshBasicMaterial toneMapped={false} />
    </instancedMesh>
  );
}

import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { createRandom } from '@/shared/lib/random.js';
import { ARENA, MAX_BUGS, fanAt, step } from './horde.js';

const dummy = new THREE.Object3D();
const tint = new THREE.Color();
const eye = new THREE.Vector3();

function place(mesh, i, x, y, z, scale, turn = 0, tilt = 0) {
  dummy.position.set(x, y, z);
  dummy.rotation.set(tilt, turn, 0);
  dummy.scale.setScalar(scale);
  dummy.updateMatrix();
  mesh.setMatrixAt(i, dummy.matrix);
}

function Scenery() {
  const rocks = useMemo(() => {
    const random = createRandom(42);
    return Array.from({ length: 90 }, () => {
      const a = random() * Math.PI * 2;
      const r = ARENA + 3 + random() * 14;
      return [Math.cos(a) * r, Math.sin(a) * r, 0.6 + random() * 3.2, random() * 3];
    });
  }, []);
  return (
    <>
      <mesh rotation-x={-Math.PI / 2}>
        <circleGeometry args={[70, 48]} />
        <meshLambertMaterial color="#2f7d5b" />
      </mesh>
      <gridHelper args={[ARENA * 2 + 4, 28, '#1d5a41', '#256a4d']} position-y={0.01} />
      {rocks.map(([x, z, s, r]) => (
        <mesh key={`${x}${z}`} position={[x, s * 0.4, z]} rotation-y={r} scale={s}>
          <boxGeometry args={[1, 1.4, 1]} />
          <meshLambertMaterial color={s > 2.4 ? '#c76a2b' : '#1e4d5c'} />
        </mesh>
      ))}
    </>
  );
}

function World({ game, input, onTick }) {
  const bugs = useRef(null);
  const heads = useRef(null);
  const chips = useRef(null);
  const fans = useRef(null);
  const hero = useRef(null);
  const rotor = useRef(null);
  const ring = useRef(null);

  useFrame(({ camera, clock }, delta) => {
    const g = game.current;
    step(g, input.current, Math.min(0.04, delta));
    const t = clock.elapsedTime;
    const moving = Math.hypot(input.current.x, input.current.z) > 0.05;
    hero.current.position.set(g.x, 0.75 + (moving ? Math.abs(Math.sin(t * 11)) * 0.22 : 0), g.z);
    hero.current.rotation.y = g.heading;
    rotor.current.rotation.z = t * 14;

    g.bugs.forEach((bug, i) => {
      const hop = Math.abs(Math.sin(t * 9 + i)) * 0.18;
      place(bugs.current, i, bug.x, bug.size * 0.42 + hop, bug.z, bug.size, bug.turn);
      place(
        heads.current,
        i,
        bug.x + Math.sin(bug.turn) * bug.size * 0.5,
        bug.size * 0.5 + hop,
        bug.z + Math.cos(bug.turn) * bug.size * 0.5,
        bug.size,
        bug.turn,
      );
      bugs.current.setColorAt(
        i,
        tint.set(bug.hit > 0 ? '#ffffff' : bug.size > 1.5 ? '#8c1fd1' : '#e8322e'),
      );
    });
    g.chips.forEach((chip, i) =>
      place(chips.current, i, chip.x, 0.35, chip.z, chip.value > 1 ? 1.6 : 1, t * 3 + i),
    );
    for (let i = 0; i < g.stats.fans; i++) {
      const at = fanAt(g, i);
      place(fans.current, i, at.x, 0.8, at.z, 1, t * 18);
    }
    bugs.current.count = heads.current.count = g.bugs.length;
    chips.current.count = Math.min(200, g.chips.length);
    fans.current.count = Math.min(12, g.stats.fans);
    for (const mesh of [bugs, heads, chips, fans]) mesh.current.instanceMatrix.needsUpdate = true;
    if (bugs.current.instanceColor) bugs.current.instanceColor.needsUpdate = true;

    const wave = Math.min(1, g.pulse.age / 0.32);
    ring.current.position.set(g.x, 0.12, g.z);
    ring.current.scale.setScalar(Math.max(0.01, wave * g.stats.radius));
    ring.current.material.opacity = (1 - wave) * 0.9;

    camera.position.lerp(eye.set(g.x, 10.5, g.z + 10), 1 - Math.exp(-6 * delta));
    camera.lookAt(camera.position.x, 0, camera.position.z - 9);
    onTick(g);
  });

  return (
    <>
      <group ref={hero}>
        <mesh>
          <boxGeometry args={[1, 1.1, 0.7]} />
          <meshLambertMaterial color="#e9edf2" />
        </mesh>
        <group ref={rotor} position-z={0.42}>
          {[0, 1, 2].map((i) => (
            <mesh key={i} rotation-z={(i * Math.PI) / 3}>
              <boxGeometry args={[0.92, 0.18, 0.06]} />
              <meshLambertMaterial color="#22262e" />
            </mesh>
          ))}
        </group>
        {[-0.25, 0.25].map((x) => (
          <mesh key={x} position={[x, -0.68, 0]}>
            <boxGeometry args={[0.22, 0.3, 0.34]} />
            <meshLambertMaterial color="#ff8a1f" />
          </mesh>
        ))}
      </group>
      <instancedMesh ref={bugs} args={[null, null, MAX_BUGS]} frustumCulled={false}>
        <dodecahedronGeometry args={[0.52]} />
        <meshLambertMaterial flatShading />
      </instancedMesh>
      <instancedMesh ref={heads} args={[null, null, MAX_BUGS]} frustumCulled={false}>
        <coneGeometry args={[0.24, 0.5, 5]} />
        <meshLambertMaterial color="#1a1020" flatShading />
      </instancedMesh>
      <instancedMesh ref={chips} args={[null, null, 200]} frustumCulled={false}>
        <octahedronGeometry args={[0.22]} />
        <meshBasicMaterial color="#59e6ff" />
      </instancedMesh>
      <instancedMesh ref={fans} args={[null, null, 12]} frustumCulled={false}>
        <boxGeometry args={[1.1, 0.12, 0.3]} />
        <meshBasicMaterial color="#ffd23d" />
      </instancedMesh>
      <mesh ref={ring} rotation-x={-Math.PI / 2}>
        <ringGeometry args={[0.82, 1, 48]} />
        <meshBasicMaterial color="#ffe28a" transparent />
      </mesh>
    </>
  );
}

export default function Arena(props) {
  return (
    <Canvas camera={{ fov: 52, position: [0, 10.5, 10] }} dpr={[1, 1.5]} gl={{ antialias: true }}>
      <color attach="background" args={['#f3a35a']} />
      <fog attach="fog" args={['#f3a35a', 22, 46]} />
      <hemisphereLight args={['#fff2d8', '#24564a', 2.2]} />
      <directionalLight position={[6, 12, 4]} intensity={2} />
      <Scenery />
      <World {...props} />
    </Canvas>
  );
}

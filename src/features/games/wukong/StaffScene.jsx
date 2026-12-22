import { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import ExplodedModel from '@/shared/three/ExplodedModel.jsx';

// Le bâton du roman : il grandit autant que son porteur le demande. Le fût
// s'étire, les embouts gardent leur taille.
function Staff({ progress }) {
  const group = useRef(null);
  useFrame(({ clock, camera }) => {
    const p = progress.get();
    group.current.rotation.y = clock.elapsedTime * 0.25;
    group.current.rotation.z = -0.5 * (1 - Math.min(1, p * 3));
    camera.position.set(0, -2 + p * 5, 13 - p * 7);
    camera.lookAt(0, p * 7, 0);
  });
  return (
    <group ref={group}>
      <ExplodedModel
        name="staff_ruyi"
        accent="#ff9a3d"
        animate={(nodes) => {
          const grow = 1 + progress.get() ** 2 * 14;
          for (const name of ['fut', 'runes']) if (nodes[name]) nodes[name].obj.scale.y = grow;
          if (nodes.embout_haut) nodes.embout_haut.obj.position.y = 3 * grow;
          if (nodes.embout_bas) nodes.embout_bas.obj.position.y = -3 * grow;
        }}
      />
    </group>
  );
}

export default function StaffScene({ progress }) {
  return (
    <Canvas
      camera={{ fov: 34 }}
      dpr={[1, 1.75]}
      gl={{ alpha: true }}
      style={{ position: 'absolute', inset: 0 }}
    >
      <Suspense fallback={null}>
        <Environment resolution={128} frames={1}>
          <Lightformer intensity={3} position={[-5, 3, 4]} scale={[4, 8, 1]} />
          <Lightformer intensity={4} color="#ffb45c" position={[6, 1, 2]} scale={[2, 9, 1]} />
          <Lightformer intensity={2} position={[0, 7, 0]} rotation-x={Math.PI / 2} scale={8} />
        </Environment>
        <Staff progress={progress} />
      </Suspense>
    </Canvas>
  );
}

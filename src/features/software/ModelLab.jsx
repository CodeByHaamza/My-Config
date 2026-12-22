import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Bounds, OrbitControls } from '@react-three/drei';
import ExplodedModel from '@/shared/three/ExplodedModel.jsx';
import Stage from '@/shared/three/Stage.jsx';

const CLAY = new THREE.MeshStandardMaterial({ color: '#c9b8a4', roughness: 0.85 });

// Remplace les matières le temps d'un mode d'affichage, puis les rend.
export default function ModelLab({ name, accent, mode, open }) {
  const [model, setModel] = useState(null);
  const target = useRef(open);
  useEffect(() => {
    target.current = open;
  }, [open]);

  useEffect(() => {
    if (!model || mode === 'rendu') return undefined;
    const hidden = new THREE.MeshBasicMaterial({
      color: '#101215',
      polygonOffset: true,
      polygonOffsetFactor: 1,
      polygonOffsetUnits: 1,
    });
    const line = new THREE.LineBasicMaterial({ color: accent, transparent: true, opacity: 0.75 });
    const saved = new Map();
    const added = [];
    for (const { obj } of Object.values(model.nodes))
      obj.traverse((mesh) => {
        if (!mesh.isMesh || saved.has(mesh)) return;
        saved.set(mesh, mesh.material);
        mesh.material = mode === 'fil' ? hidden : CLAY;
        // Seules les arêtes franches sont tracées : le maillage complet est illisible.
        if (mode === 'fil')
          added.push([
            mesh,
            new THREE.LineSegments(new THREE.EdgesGeometry(mesh.geometry, 28), line),
          ]);
      });
    added.forEach(([mesh, lines]) => mesh.add(lines));
    return () => {
      added.forEach(([mesh, lines]) => {
        mesh.remove(lines);
        lines.geometry.dispose();
      });
      saved.forEach((material, mesh) => {
        mesh.material = material;
      });
      hidden.dispose();
      line.dispose();
    };
  }, [model, mode, accent]);

  return (
    <Stage
      accent={accent}
      accent2="#ffffff"
      background="#101215"
      level={1.4}
      bloom={0.4}
      label="Modèle 3D à faire tourner"
    >
      <Bounds fit clip observe margin={1.35}>
        <ExplodedModel
          name={name}
          accent={accent}
          explode={() => target.current}
          onReady={setModel}
        />
      </Bounds>
      <OrbitControls
        makeDefault
        enablePan={false}
        enableZoom={false}
        autoRotate
        autoRotateSpeed={0.8}
      />
    </Stage>
  );
}

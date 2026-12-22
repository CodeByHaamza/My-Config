import { asset } from '@/shared/lib/asset.js';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import { stagger } from './math.js';

// Les modèles sortent de tools/blender : chaque nœud porte ses consignes dans
// userData (décalage éclaté ex/ey/ez, ordre de départ, rotation, libellé…).
// Ce composant les lit ; il ne connaît aucune pièce en particulier.
useGLTF.setDecoderPath(asset('/draco/'));

export const modelUrl = (name) => asset(`/assets/models/${name}.glb`);

// Matières dont chaque pièce a besoin en exemplaire propre pour s'animer seule.
const OWN = /^(led|coeur|vcache|die|ecran|tuyau_|silicium|runes)/;

function prepare(scene, accent) {
  const root = scene.clone(true);
  const nodes = {};
  root.updateMatrixWorld(true);
  root.traverse((obj) => {
    if (obj.userData.order !== undefined) {
      nodes[obj.name] = {
        obj,
        name: obj.name,
        data: obj.userData,
        base: obj.position.clone(),
        offset: new THREE.Vector3(obj.userData.ex, obj.userData.ey, obj.userData.ez),
        mats: {},
      };
    }
  });
  const color = new THREE.Color(accent);
  for (const node of Object.values(nodes)) {
    node.obj.traverse((mesh) => {
      if (!mesh.isMesh) return;
      if (OWN.test(mesh.material.name)) {
        mesh.material = mesh.material.clone();
        node.mats[mesh.material.name] = mesh.material;
      }
      const { material } = mesh;
      if (material.name === 'led') {
        material.color.set('#0a0a0a');
        material.emissive.copy(color);
        material.emissiveIntensity = 3;
      }
      if (material.name === 'verre') {
        material.transparent = true;
        material.depthWrite = false;
        material.opacity = 0.16;
        material.roughness = 0.04;
      }
    });
  }
  return { root, nodes, bounds: measure(root, nodes) };
}

function measure(root, nodes) {
  const box = (e) => {
    for (const n of Object.values(nodes)) n.obj.position.copy(n.base).addScaledVector(n.offset, e);
    root.updateMatrixWorld(true);
    const b = new THREE.Box3().setFromObject(root);
    return {
      center: b.getCenter(new THREE.Vector3()),
      radius: b.getSize(new THREE.Vector3()).length() / 2,
      floor: b.min.y,
    };
  };
  const exploded = box(1);
  return { exploded, closed: box(0) };
}

export default function ExplodedModel({
  name,
  accent = '#ffffff',
  explode,
  spin = 1,
  animate,
  onReady,
  ...props
}) {
  const { scene } = useGLTF(modelUrl(name));
  const model = useMemo(() => prepare(scene, accent), [scene, accent]);
  const current = useRef(0);

  useEffect(() => {
    onReady?.(model);
  }, [model, onReady]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const e = explode ? explode() : 0;
    current.current = e;
    for (const node of Object.values(model.nodes)) {
      node.obj.position.copy(node.base).addScaledVector(node.offset, stagger(e, node.data.order));
      if (node.data.spin) {
        node.obj.rotation[node.data.axis] +=
          node.data.spin * dt * (typeof spin === 'function' ? spin(node) : spin);
      }
    }
    animate?.(model.nodes, { t: state.clock.elapsedTime, dt, e, state });
  });

  return <primitive object={model.root} {...props} />;
}

export const preloadModel = (name) => useGLTF.preload(modelUrl(name));

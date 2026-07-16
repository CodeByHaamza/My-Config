import ModelViewer3D, { preloadModel } from './ModelViewer3D.jsx';

// Carte graphique : RTX 3090 (approx. de la RTX 5080 — voir docs/3d-models.md).
const MODEL_URL = '/assets/models/gpu_rtx3090.glb';

export default function GpuModel3D() {
  return (
    <ModelViewer3D
      url={MODEL_URL}
      targetSize={4.6}
      tilt={[0.15, -0.5, 0]}
      cameraPosition={[0, 0.6, 3.7]}
      testId="gpu-model-3d"
      ariaLabel="Modèle 3D de la carte graphique GeForce RTX (série haut de gamme NVIDIA), rotative — la RTX 5080 GAMING OC partage la même silhouette triple ventilateur"
    />
  );
}

preloadModel(MODEL_URL);

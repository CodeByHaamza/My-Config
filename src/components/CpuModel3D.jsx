import ModelViewer3D, { preloadModel } from './ModelViewer3D.jsx';

// Processeur : AMD Ryzen 9 9950X3D (match exact).
const MODEL_URL = '/assets/models/cpu_ryzen9_9950x3d.glb';

export default function CpuModel3D() {
  return (
    <ModelViewer3D
      url={MODEL_URL}
      targetSize={3.1}
      tilt={[0.35, -0.4, 0]}
      cameraPosition={[0, 1.1, 5.2]}
      lightBoost={1.7}
      testId="cpu-model-3d"
      ariaLabel="Modèle 3D du processeur AMD Ryzen 9 9950X3D, rotatif"
    />
  );
}

preloadModel(MODEL_URL);

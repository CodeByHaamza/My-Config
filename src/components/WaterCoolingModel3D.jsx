import ModelViewer3D, { preloadModel } from './ModelViewer3D.jsx';

// Watercooling : AIO triple ventilateur RGB (stylisé).
const MODEL_URL = '/assets/models/watercooling_rog_ryuo.glb';

export default function WaterCoolingModel3D() {
  return (
    <ModelViewer3D
      url={MODEL_URL}
      targetSize={4.2}
      tilt={[0.1, -0.3, 0]}
      cameraPosition={[0, 0.6, 6]}
      spinSpeed={0.4}
      testId="wc-model-3d"
      ariaLabel="Modèle 3D du watercooling AIO 360 mm à triple ventilateur RGB, rotatif"
    />
  );
}

preloadModel(MODEL_URL);

import ModelViewer3D, { preloadModel } from './ModelViewer3D.jsx';

// Alimentation : bloc ATX générique (le ROG Strix 1000P n'existe pas en modèle
// libre — même silhouette). 750 Ko à l'origine, optimisé à 43 Ko (Draco+WebP).
const MODEL_URL = '/assets/models/psu_rog_strix.glb';

export default function PsuModel3D() {
  return (
    <ModelViewer3D
      url={MODEL_URL}
      targetSize={4}
      tilt={[0.15, -0.5, 0]}
      cameraPosition={[0, 0.6, 6]}
      spinSpeed={0.4}
      testId="psu-model-3d"
      ariaLabel="Modèle 3D d'un bloc d'alimentation ATX, rotatif"
    />
  );
}

preloadModel(MODEL_URL);

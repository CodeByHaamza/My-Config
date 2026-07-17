import ModelViewer3D, { preloadModel } from './ModelViewer3D.jsx';

// Boîtier : un PC de gaming complet monté (le boîtier n'a d'intérêt qu'habité).
// 12 Mo à l'origine, optimisé à 1,3 Mo (Draco + WebP).
const MODEL_URL = '/assets/models/case_gaming_pc.glb';

export default function CaseModel3D() {
  return (
    <ModelViewer3D
      url={MODEL_URL}
      targetSize={4.3}
      tilt={[0.05, -0.4, 0]}
      cameraPosition={[0, 0.3, 6.8]}
      spinSpeed={0.3}
      lightBoost={1.5}
      testId="case-model-3d"
      ariaLabel="Modèle 3D d'un PC de gaming complet monté dans son boîtier, rotatif"
    />
  );
}

preloadModel(MODEL_URL);

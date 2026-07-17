import ModelViewer3D, { preloadModel } from './ModelViewer3D.jsx';

// Boîtier : un PC de gaming complet monté (le boîtier n'a d'intérêt qu'habité).
// 70 Mo à l'origine, optimisé à 1,8 Mo (Draco + WebP).
const MODEL_URL = '/assets/models/case_gaming_pc.glb';

export default function CaseModel3D() {
  return (
    <ModelViewer3D
      url={MODEL_URL}
      targetSize={4.4}
      tilt={[0.1, -0.5, 0]}
      cameraPosition={[0, 0.6, 6.4]}
      spinSpeed={0.35}
      testId="case-model-3d"
      ariaLabel="Modèle 3D d'un PC de gaming complet monté dans son boîtier, rotatif"
    />
  );
}

preloadModel(MODEL_URL);

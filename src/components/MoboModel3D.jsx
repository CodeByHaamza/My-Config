import ModelViewer3D, { preloadModel } from './ModelViewer3D.jsx';

// Carte mère : modèle ATX illustratif (Asus B550 Strix — même architecture que
// notre B850 AORUS ELITE). 111 Mo à l'origine, optimisé à 2,5 Mo (Draco+WebP).
const MODEL_URL = '/assets/models/motherboard_b550.glb';

export default function MoboModel3D() {
  return (
    <ModelViewer3D
      url={MODEL_URL}
      targetSize={4.2}
      tilt={[0.55, 0, 0]}
      cameraPosition={[0, 1.3, 6.6]}
      spinSpeed={0.35}
      testId="mobo-model-3d"
      ariaLabel="Modèle 3D d'une carte mère ATX, vue rotative"
    />
  );
}

preloadModel(MODEL_URL);

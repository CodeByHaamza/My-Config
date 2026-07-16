import ModelViewer3D, { preloadModel } from './ModelViewer3D.jsx';

// Mémoire : G.Skill Trident Z RGB (approx. DDR4 de notre Trident Z5 — affiché
// tel quel, licence CC BY-NC-ND, voir CREDITS.md). Le customiseur RGB utilise
// les barrettes stylisées maison (RamSticks3D), recolorables.
const MODEL_URL = '/assets/models/ram_trident_z.glb';

export default function RamModel3D() {
  return (
    <ModelViewer3D
      url={MODEL_URL}
      targetSize={4}
      tilt={[0.1, -0.4, 0]}
      cameraPosition={[0, 0.8, 6.5]}
      testId="ram-model-3d"
      ariaLabel="Modèle 3D d'une barrette de mémoire G.Skill Trident Z RGB, rotative"
    />
  );
}

preloadModel(MODEL_URL);

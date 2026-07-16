import ModelViewer3D, { preloadModel } from './ModelViewer3D.jsx';
import { storageDevices } from '../data/storage.js';

// Stockage : SSD NVMe / disque dur, selon l'appareil choisi dans le hero.
export default function StorageModel3D({ device }) {
  return (
    <ModelViewer3D
      url={device.model}
      targetSize={device.targetSize}
      tilt={[0.35, 0, 0]}
      cameraPosition={[0, 0.8, 5.5]}
      testId="storage-model-3d"
      ariaLabel={
        device.id === 'ssd'
          ? 'Modèle 3D du SSD NVMe M.2 Samsung 990, rotatif'
          : "Modèle 3D d'un disque dur 3,5 pouces, rotatif"
      }
    />
  );
}

for (const d of storageDevices) preloadModel(d.model);

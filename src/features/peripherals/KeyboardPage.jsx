import { lazy } from 'react';
import DevicePage from './DevicePage.jsx';
import ActuationLab from './labs/ActuationLab.jsx';
import SpeedTapLab from './labs/SpeedTapLab.jsx';

const KeyboardStage = lazy(() => import('./scenes/KeyboardStage.jsx'));

const LABS = [
  {
    id: 'aimant',
    nav: 'Déclenchement',
    title: 'À quel millimètre ?',
    intro:
      'Un clavier classique décide pour toi. Ici tu règles le point de déclenchement, puis tu enfonces la touche doucement pour le sentir.',
    Lab: ActuationLab,
  },
  {
    id: 'speed-tap',
    nav: 'Speed Tap',
    title: 'La dernière touche gagne',
    intro:
      'Garde Q enfoncé et tape D par-dessus. Sans Speed Tap, le personnage hésite. Avec, il repart dans l’autre sens tout de suite.',
    Lab: SpeedTapLab,
  },
];

export default function KeyboardPage() {
  return <DevicePage id="clavier" Stage={KeyboardStage} labs={LABS} />;
}

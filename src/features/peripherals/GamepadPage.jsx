import { lazy } from 'react';
import DevicePage from './DevicePage.jsx';
import GamepadLab from './labs/GamepadLab.jsx';
import ParryLab from './labs/ParryLab.jsx';

const GamepadStage = lazy(() => import('./scenes/GamepadStage.jsx'));

const LABS = [
  {
    id: 'banc',
    nav: 'Banc d’essai',
    title: 'Banc d’essai',
    intro:
      'N’importe quelle manette reconnue par ton navigateur fonctionne. On voit la dérive des joysticks au centième près.',
    Lab: GamepadLab,
  },
  {
    id: 'parade',
    nav: 'La parade',
    title: 'La parade',
    intro:
      'Ce que Sekiro apprend dans la douleur : bloquer au moment exact où les lames se touchent. Bouton A, Espace ou clic.',
    Lab: ParryLab,
  },
];

export default function GamepadPage() {
  return <DevicePage id="manette" Stage={GamepadStage} labs={LABS} />;
}

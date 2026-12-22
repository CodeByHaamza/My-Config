import { lazy } from 'react';
import DevicePage from './DevicePage.jsx';
import DpiLab from './labs/DpiLab.jsx';
import MousepadLab from './labs/MousepadLab.jsx';

const MouseStage = lazy(() => import('./scenes/MouseStage.jsx'));

const LABS = [
  {
    id: 'dpi',
    nav: 'DPI',
    title: 'Un centimètre de main',
    intro:
      'Règle la sensibilité et regarde jusqu’où part le pointeur, à l’échelle de mes deux écrans.',
    Lab: DpiLab,
  },
  {
    id: 'tapis',
    nav: 'Tapis',
    title: 'Le tapis fait 90 cm',
    intro:
      'The G-Lab Barium : 12 €, et la pièce la plus grande du bureau. Fais glisser la souris dessus.',
    Lab: MousepadLab,
  },
];

export default function MousePage() {
  return <DevicePage id="souris" Stage={MouseStage} labs={LABS} />;
}

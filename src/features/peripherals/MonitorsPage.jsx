import { lazy } from 'react';
import DevicePage from './DevicePage.jsx';
import HertzLab from './labs/HertzLab.jsx';
import SharpnessLab from './labs/SharpnessLab.jsx';

const MonitorStage = lazy(() => import('./scenes/MonitorStage.jsx'));

const LABS = [
  {
    id: 'hertz',
    nav: 'Hertz',
    title: 'Voir les hertz',
    intro: 'Trois écrans, le même objet, la même vitesse. Seul le nombre d’images change.',
    Lab: HertzLab,
  },
  {
    id: 'nettete',
    nav: '4K ou Full HD',
    title: 'Quatre fois plus de pixels',
    intro: 'Le même texte, affiché avec les pixels d’un écran Full HD puis ceux d’un écran 4K.',
    Lab: SharpnessLab,
  },
];

export default function MonitorsPage() {
  return <DevicePage id="ecrans" Stage={MonitorStage} labs={LABS} />;
}

import { useCallback, useMemo, useRef } from 'react';
import * as THREE from 'three';
import Stage from '@/shared/three/Stage.jsx';
import Rig from '@/shared/three/Rig.jsx';
import ExplodedModel from '@/shared/three/ExplodedModel.jsx';
import PcBuild from './PcBuild.jsx';

const SHOTS = [{ at: 0, az: 22, el: 10, zoom: 1.05, shift: -0.17 }];
const GLASS = /^vitre/;

// Le build complet, vitre retirée : chaque pièce se survole et se clique.
export default function BuildStage({
  accent,
  accent2,
  hovered,
  onHover,
  onPick,
  shots = SHOTS,
  className,
}) {
  const bounds = useRef({
    closed: { center: new THREE.Vector3(0, 0, 0), radius: 3.75 },
    exploded: { center: new THREE.Vector3(0, 0, 0), radius: 3.75 },
  });
  const progress = useMemo(() => ({ get: () => 0 }), []);
  const hideGlass = useCallback(({ nodes }) => {
    for (const node of Object.values(nodes)) if (GLASS.test(node.name)) node.obj.visible = false;
  }, []);

  return (
    <Stage
      accent={accent}
      accent2={accent2}
      level={1.7}
      label="Le PC monté, vitre ouverte. La liste des pièces à côté donne les mêmes liens."
      className={`${className} ${hovered ? 'cursor-pointer' : ''}`}
    >
      <Rig shots={shots} progress={progress} bounds={bounds} />
      <ExplodedModel name="case_shadow_base" accent={accent} onReady={hideGlass} />
      <PcBuild accent={accent} hovered={hovered} onHover={onHover} onPick={onPick} />
    </Stage>
  );
}

import { useCallback, useRef, useState } from 'react';
import Stage from './Stage.jsx';
import ExplodedModel from './ExplodedModel.jsx';
import Rig from './Rig.jsx';
import GhostWord from './GhostWord.jsx';
import { CalloutLayer, CalloutProjector } from './callouts.jsx';
import { plateau } from './math.js';

const defaultCurve = (p) => plateau(p, 0.12, 0.36, 0.66, 0.84);

// Mise en scène d'une pièce : le modèle s'ouvre au défilement, la caméra suit
// ses plans, les légendes apparaissent, puis tout se referme. `children` reçoit
// de quoi brancher l'effet propre à chaque page.
export default function HeroStage({
  page,
  progress,
  model,
  shots,
  curve = defaultCurve,
  animate,
  spin,
  callouts = true,
  still,
  bloom,
  level,
  label,
  children,
}) {
  const [loaded, setLoaded] = useState(null);
  const bounds = useRef(null);
  const layer = useRef(null);
  const explode = useCallback(() => curve(progress.get()), [curve, progress]);
  const handleReady = useCallback((next) => {
    bounds.current = next.bounds;
    setLoaded(next);
    layer.current?.setLabels(
      Object.values(next.nodes)
        .map((n) => n.data.label)
        .filter(Boolean),
    );
  }, []);

  return (
    <Stage
      accent={page.accent}
      accent2={page.accent2}
      bloom={bloom}
      level={level}
      label={label ?? `${page.model} en 3D, à faire tourner à la souris`}
      overlay={callouts && <CalloutLayer ref={layer} />}
    >
      <Rig shots={shots} progress={progress} bounds={bounds} explode={explode} still={still} />
      <GhostWord text={page.acronym} color={page.accent} bounds={bounds} progress={progress} />
      <ExplodedModel
        key={model}
        name={model}
        accent={page.accent}
        explode={explode}
        spin={spin}
        animate={animate}
        onReady={handleReady}
      />
      {callouts && <CalloutProjector model={loaded} layer={layer} explode={explode} />}
      {children?.({ progress, explode, loaded, bounds })}
    </Stage>
  );
}

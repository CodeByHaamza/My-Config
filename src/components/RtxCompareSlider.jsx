import { useState } from 'react';
import {
  ReactCompareSlider,
  ReactCompareSliderImage,
  ReactCompareSliderHandle,
} from 'react-compare-slider';
import GameSelect from './GameSelect.jsx';
import { rtxScenes } from '../data/gpu.js';

// Comparateur RTX ON/OFF : captures officielles NVIDIA (vraies paires
// on/off par jeu), comparées avec react-compare-slider (poignée draggable
// à la souris, au doigt et aux flèches clavier).

function Badge({ children, tone }) {
  return (
    <span
      className={`pointer-events-none absolute top-3 z-10 rounded-full bg-black/70 px-3 py-1 text-xs font-bold tracking-widest ${
        tone === 'on' ? 'left-3 text-pink-300' : 'right-3 text-slate-200'
      }`}
    >
      {children}
    </span>
  );
}

export default function RtxCompareSlider() {
  const [sceneId, setSceneId] = useState(rtxScenes[0].id);
  const scene = rtxScenes.find((s) => s.id === sceneId);

  return (
    <div>
      <GameSelect
        label="Choisir le jeu"
        options={rtxScenes}
        value={sceneId}
        onChange={setSceneId}
      />

      <p className="mt-4 text-sm leading-relaxed" style={{ color: 'var(--theme-text-muted)' }}>
        <strong className="text-slate-200">{scene.name}</strong> — ce qui change avec RTX ON :{' '}
        {scene.difference}.
      </p>

      <div className="relative mt-4 overflow-hidden rounded-xl border border-white/10">
        <ReactCompareSlider
          position={50}
          itemOne={
            <div className="relative h-full w-full">
              <ReactCompareSliderImage
                src={scene.on}
                alt={`${scene.name} avec ray tracing activé (RTX ON)`}
              />
              <Badge tone="on">RTX ON</Badge>
            </div>
          }
          itemTwo={
            <div className="relative h-full w-full">
              <ReactCompareSliderImage
                src={scene.off}
                alt={`${scene.name} sans ray tracing (RTX OFF)`}
              />
              <Badge tone="off">RTX OFF</Badge>
            </div>
          }
          handle={
            <ReactCompareSliderHandle
              buttonStyle={{
                border: '2px solid rgba(255,255,255,0.9)',
                background: 'rgba(13,15,22,0.85)',
                backdropFilter: 'blur(4px)',
                boxShadow: '0 0 20px rgba(255,0,128,0.5)',
                width: 44,
                height: 44,
              }}
              linesStyle={{ background: 'rgba(255,255,255,0.9)', width: 2 }}
            />
          }
        />
      </div>

      <div
        className="mt-2 flex flex-col gap-1 text-xs sm:flex-row sm:items-center sm:justify-between"
        style={{ color: 'var(--theme-text-muted)' }}
      >
        <p>Fais glisser la poignée (souris, doigt ou flèches du clavier) pour comparer.</p>
        <p>Captures officielles © {scene.credit}</p>
      </div>
    </div>
  );
}

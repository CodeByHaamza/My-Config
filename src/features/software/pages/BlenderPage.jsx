import { Suspense, lazy, useState } from 'react';
import { HARDWARE, PERIPHERALS } from '@/shared/siteMap.js';
import { useMode3D } from '@/shared/hooks/useMode3D.js';
import SoftPage from '../SoftPage.jsx';

const ModelLab = lazy(() => import('../ModelLab.jsx'));
const MODELS = [...HARDWARE, ...PERIPHERALS].map((item) => ({
  ...item,
  model: item.poster.match(/([^/]+)\.webp$/)[1],
}));
const MODES = [
  ['fil', 'Fil de fer'],
  ['argile', 'Argile'],
  ['rendu', 'Rendu'],
];

export default function BlenderPage() {
  const [item, setItem] = useState(MODELS[0]);
  const [mode, setMode] = useState('fil');
  const [open, setOpen] = useState(0);
  const { mode: view } = useMode3D();

  return (
    <SoftPage
      id="blender"
      title="Rien n’a été téléchargé"
      intro="Tous les modèles 3D du site sont construits par des scripts Python lancés dans Blender, à partir des dimensions des vraies pièces. Voilà l’atelier : tourne, démonte, change la matière."
      note="Une unité vaut dix centimètres. Les scripts sont dans le dossier tools/blender du dépôt."
    >
      <div className="relative h-[68vh] min-h-96 overflow-hidden rounded-2xl bg-[#101215]">
        {view === 'poster' ? (
          <img src={item.poster} alt={item.model} className="h-full w-full object-contain" />
        ) : (
          <Suspense fallback={null}>
            <ModelLab
              key={item.id}
              name={item.model}
              accent={item.accent}
              mode={mode}
              open={open}
            />
          </Suspense>
        )}
        <div
          className="absolute top-4 left-4 flex gap-1 rounded-full bg-black/70 p-1"
          role="group"
          aria-label="Affichage"
        >
          {MODES.map(([id, label]) => (
            <button
              key={id}
              type="button"
              aria-pressed={mode === id}
              onClick={() => setMode(id)}
              className={`cursor-pointer rounded-full px-4 py-1.5 text-sm font-bold ${mode === id ? 'bg-accent text-ink' : 'text-white'}`}
            >
              {label}
            </button>
          ))}
        </div>
        <label className="absolute right-6 bottom-5 left-6 flex items-center gap-4 font-bold text-white">
          Démonter
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={open}
            onChange={(event) => setOpen(Number(event.target.value))}
            className="flex-1 accent-(--accent)"
          />
        </label>
      </div>
      <ul className="mt-4 flex gap-2 overflow-x-auto pb-2">
        {MODELS.map((model) => (
          <li key={model.id}>
            <button
              type="button"
              aria-pressed={item.id === model.id}
              aria-label={model.title}
              onClick={() => {
                setItem(model);
                setOpen(0);
              }}
              className={`block h-20 w-28 cursor-pointer overflow-hidden rounded-xl ${item.id === model.id ? 'bg-accent/35' : 'bg-white/[0.05] hover:bg-white/10'}`}
            >
              <img
                src={model.poster}
                alt=""
                loading="lazy"
                className="h-full w-full object-contain"
              />
            </button>
          </li>
        ))}
      </ul>
    </SoftPage>
  );
}

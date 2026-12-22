import { useEffect, useState } from 'react';
import SoftPage from '../SoftPage.jsx';
import { SERVICES, startWaves, toYaml, withNeeds } from '../logic/compose.js';

export default function DockerPage() {
  const [ids, setIds] = useState(() => withNeeds(['site']));
  const [up, setUp] = useState([]);
  const [running, setRunning] = useState(false);

  // Chaque vague démarre une seconde après la précédente.
  useEffect(() => {
    if (!running) return undefined;
    const waves = startWaves(ids);
    const timers = waves.map((wave, i) =>
      setTimeout(() => setUp((all) => [...all, ...wave]), 700 + i * 1000),
    );
    return () => timers.forEach(clearTimeout);
  }, [running, ids]);

  const stop = () => {
    setRunning(false);
    setUp([]);
  };
  const toggle = (id) => {
    stop();
    setIds((all) => {
      if (!all.includes(id)) return withNeeds([...all, id]);
      // Retirer un service retire aussi ceux qui en dépendent.
      const gone = new Set([id]);
      for (const s of SERVICES) if (s.needs.some((n) => gone.has(n))) gone.add(s.id);
      return all.filter((other) => !gone.has(other));
    });
  };

  return (
    <SoftPage
      id="docker"
      title="Tout dans des boîtes"
      intro="Choisis tes services. Les dépendances s’ajoutent toutes seules, et la pile démarre dans le bon ordre : la base d’abord, le site en dernier."
      note="Ce site aussi a son image Docker : un serveur nginx et les fichiers compilés, rien d’autre."
    >
      <div className="grid gap-8 lg:grid-cols-[1.35fr_1fr]">
        <div>
          <div className="flex flex-wrap gap-2.5">
            {SERVICES.map(({ id, name }) => (
              <button
                key={id}
                type="button"
                aria-pressed={ids.includes(id)}
                onClick={() => toggle(id)}
                className={`font-tech cursor-pointer rounded-full px-5 py-2 ${ids.includes(id) ? 'bg-accent text-white' : 'bg-white/10 text-slate-300'}`}
              >
                {name}
              </button>
            ))}
          </div>
          <div className="mt-8 flex min-h-80 flex-col-reverse gap-2 [perspective:900px]">
            {ids.length === 0 && <p className="text-muted">Rien à lancer. Choisis un service.</p>}
            {ids.map((id) => {
              const { name, image, size } = SERVICES.find((s) => s.id === id);
              const on = up.includes(id);
              return (
                <div
                  key={id}
                  className={`relative flex h-16 origin-bottom items-center justify-between px-5 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${on ? 'bg-accent text-white' : running ? 'bg-accent/25 text-slate-200' : 'bg-white/[0.07] text-slate-300'}`}
                  style={{
                    width: `${52 + size * 12}%`,
                    transform: on ? 'none' : running ? 'rotateX(-24deg)' : 'rotateX(-8deg)',
                    backgroundImage:
                      'repeating-linear-gradient(90deg, rgb(0 0 0 / 0.16) 0 2px, transparent 2px 22px)',
                  }}
                >
                  <span className="font-display text-lg">{name}</span>
                  <span className="font-tech text-sm">{on ? 'en marche' : image}</span>
                </div>
              );
            })}
          </div>
          <button
            type="button"
            disabled={!ids.length}
            onClick={() => (running ? stop() : setRunning(true))}
            className="mt-8 cursor-pointer bg-accent px-7 py-3 font-bold text-white disabled:opacity-40"
          >
            {running ? 'Tout arrêter' : 'Tout lancer'}
          </button>
          <span className="ml-5 text-muted" aria-live="polite">
            {running && `${up.length} sur ${ids.length} en marche`}
          </span>
        </div>
        <pre className="font-tech overflow-auto rounded-2xl bg-panel p-6 text-sm leading-7 text-slate-300">
          {toYaml(ids)}
        </pre>
      </div>
    </SoftPage>
  );
}

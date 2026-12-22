import { useEffect, useRef, useState } from 'react';
import SoftPage from '../SoftPage.jsx';
import { branch, checkout, commit, isMerged, merge, newRepo } from '../logic/gitgraph.js';

const COLORS = ['#f05a3c', '#59d6ff', '#a6ff3d', '#ffd84d'];
const NAMES = ['lumieres', 'mini-jeux', 'mobile'];
const STEP = 92;
const LANE = 74;

const start = () => {
  let repo = commit(newRepo());
  repo = commit(commit(branch(repo, 'lumieres')));
  repo = commit(checkout(repo, 'main'));
  return repo;
};

export default function GitPage() {
  const [repo, setRepo] = useState(start);
  const view = useRef(null);
  const nextName = NAMES.find((name) => repo.branches[name] === undefined);
  const mergeable = repo.lanes.filter(
    (name) => name !== repo.current && !isMerged(repo, name, repo.current),
  );
  const at = ({ id, lane }) => [50 + id * STEP, 50 + lane * LANE];

  useEffect(() => {
    view.current.scrollTo?.({ left: view.current.scrollWidth, behavior: 'smooth' });
  }, [repo.commits.length]);

  const button =
    'cursor-pointer rounded-full bg-white/10 px-5 py-2.5 font-bold text-white hover:bg-accent hover:text-ink';

  return (
    <SoftPage
      id="github"
      title="L’historique, à la main"
      intro="Commite, ouvre une branche, reviens, fusionne. Le graphe se dessine au fur et à mesure, et il suit les vraies règles de Git."
      note="Le vrai historique de ce projet est public sur mon GitHub, avec les tests qui passent à chaque envoi."
    >
      <div ref={view} className="overflow-x-auto rounded-2xl bg-panel p-4">
        <svg
          width={Math.max(700, 130 + repo.commits.length * STEP)}
          height={64 + repo.lanes.length * LANE + 30}
          role="img"
          aria-label={`${repo.commits.length} commits sur ${repo.lanes.length} branches`}
        >
          {repo.commits.flatMap((c) =>
            c.parents.map((p) => {
              const [x1, y1] = at(repo.commits[p]);
              const [x2, y2] = at(c);
              const lane = Math.max(c.lane, repo.commits[p].lane);
              return (
                <path
                  key={`${c.id}-${p}`}
                  d={`M${x1} ${y1}C${x1 + 46} ${y1} ${x2 - 46} ${y2} ${x2} ${y2}`}
                  pathLength="1"
                  className="git-edge"
                  stroke={COLORS[lane]}
                />
              );
            }),
          )}
          {repo.commits.map((c) => {
            const [x, y] = at(c);
            const heads = repo.lanes.filter((name) => repo.branches[name] === c.id);
            return (
              <g key={c.id}>
                <circle
                  cx={x}
                  cy={y}
                  r={c.parents.length > 1 ? 14 : 11}
                  fill={c.parents.length > 1 ? '#0b0d11' : COLORS[c.lane]}
                  stroke={COLORS[c.lane]}
                  strokeWidth="5"
                  className="git-dot"
                >
                  <title>{c.message}</title>
                </circle>
                {heads.map((name, i) => (
                  <text
                    key={name}
                    x={x}
                    y={y + 34 + i * 18}
                    textAnchor="middle"
                    fill={name === repo.current ? '#fff' : '#a2abb8'}
                    fontWeight={name === repo.current ? 800 : 500}
                    fontSize="15"
                  >
                    {name}
                  </text>
                ))}
              </g>
            );
          })}
        </svg>
      </div>
      <p className="mt-5 text-lg text-slate-300" aria-live="polite">
        Dernier commit : <strong className="text-white">{repo.commits.at(-1).message}</strong>
      </p>
      <div className="mt-5 flex flex-wrap gap-3">
        <button type="button" className={button} onClick={() => setRepo((r) => commit(r))}>
          Commiter sur {repo.current}
        </button>
        {nextName && (
          <button
            type="button"
            className={button}
            onClick={() => setRepo((r) => branch(r, nextName))}
          >
            Créer {nextName}
          </button>
        )}
        {repo.lanes
          .filter((name) => name !== repo.current)
          .map((name) => (
            <button
              key={name}
              type="button"
              className={button}
              onClick={() => setRepo((r) => checkout(r, name))}
            >
              Aller sur {name}
            </button>
          ))}
        {mergeable.map((name) => (
          <button
            key={name}
            type="button"
            className={button}
            onClick={() => setRepo((r) => merge(r, name))}
          >
            Fusionner {name}
          </button>
        ))}
        <button
          type="button"
          className="cursor-pointer px-3 text-muted hover:text-white"
          onClick={() => setRepo(newRepo())}
        >
          Repartir de zéro
        </button>
      </div>
    </SoftPage>
  );
}

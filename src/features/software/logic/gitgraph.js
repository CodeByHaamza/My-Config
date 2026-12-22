// Un mini dépôt : des commits, des branches, une branche courante.
const MESSAGES = [
  'Ajoute les ventilateurs qui tournent',
  'Corrige la RAM qui flottait',
  'Allume la carte graphique',
  'Range les câbles',
  'Adoucit la caméra',
  'Retire un bug, en ajoute deux',
  'Nettoie derrière les deux bugs',
];

export const newRepo = () => ({
  commits: [{ id: 0, lane: 0, parents: [], message: 'Premier commit' }],
  branches: { main: 0 },
  lanes: ['main'],
  current: 'main',
});

const message = (repo) => MESSAGES[(repo.commits.length - 1) % MESSAGES.length];

export function commit(repo, text = message(repo)) {
  const id = repo.commits.length;
  return {
    ...repo,
    commits: [
      ...repo.commits,
      {
        id,
        lane: repo.lanes.indexOf(repo.current),
        parents: [repo.branches[repo.current]],
        message: text,
      },
    ],
    branches: { ...repo.branches, [repo.current]: id },
  };
}

export function branch(repo, name) {
  if (repo.branches[name] !== undefined) return repo;
  return {
    ...repo,
    branches: { ...repo.branches, [name]: repo.branches[repo.current] },
    lanes: [...repo.lanes, name],
    current: name,
  };
}

export const checkout = (repo, name) =>
  repo.branches[name] === undefined ? repo : { ...repo, current: name };

export function isMerged(repo, from, into) {
  const seen = new Set();
  const visit = (id) => {
    if (seen.has(id)) return;
    seen.add(id);
    repo.commits[id].parents.forEach(visit);
  };
  visit(repo.branches[into]);
  return seen.has(repo.branches[from]);
}

// Fusionne `from` dans la branche courante ; sans effet si c'est déjà fait.
export function merge(repo, from) {
  if (from === repo.current || isMerged(repo, from, repo.current)) return repo;
  const id = repo.commits.length;
  return {
    ...repo,
    commits: [
      ...repo.commits,
      {
        id,
        lane: repo.lanes.indexOf(repo.current),
        parents: [repo.branches[repo.current], repo.branches[from]],
        message: `Fusionne ${from}`,
      },
    ],
    branches: { ...repo.branches, [repo.current]: id },
  };
}

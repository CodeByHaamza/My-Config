// Services disponibles et ordre de démarrage : un service attend ceux dont il
// dépend, comme `depends_on` dans un fichier compose.
export const SERVICES = [
  { id: 'base', name: 'postgres', image: 'postgres:17', needs: [], port: 5432, size: 3 },
  { id: 'cache', name: 'redis', image: 'redis:8', needs: [], port: 6379, size: 2 },
  {
    id: 'api',
    name: 'api',
    image: 'node:24-alpine',
    needs: ['base', 'cache'],
    port: 3000,
    size: 3,
  },
  { id: 'worker', name: 'worker', image: 'node:24-alpine', needs: ['cache'], port: null, size: 2 },
  { id: 'site', name: 'site', image: 'nginx:alpine', needs: ['api'], port: 8080, size: 4 },
];

const service = (id) => SERVICES.find((s) => s.id === id);

// Ajoute tout ce qu'il faut pour que la sélection puisse démarrer.
export function withNeeds(ids) {
  const all = new Set();
  const visit = (id) => {
    if (all.has(id)) return;
    all.add(id);
    service(id).needs.forEach(visit);
  };
  ids.forEach(visit);
  return SERVICES.map((s) => s.id).filter((id) => all.has(id));
}

// Vagues de démarrage : tout ce qui est prêt part en même temps.
export function startWaves(ids) {
  const waves = [];
  const up = new Set();
  let left = [...ids];
  while (left.length) {
    const wave = left.filter((id) => service(id).needs.every((n) => up.has(n)));
    if (!wave.length) throw new Error(`Dépendance manquante pour ${left.join(', ')}`);
    wave.forEach((id) => up.add(id));
    left = left.filter((id) => !up.has(id));
    waves.push(wave);
  }
  return waves;
}

export function toYaml(ids) {
  const blocks = ids.map((id) => {
    const { name, image, needs, port } = service(id);
    return [
      `  ${name}:`,
      `    image: ${image}`,
      port && `    ports: ["${port}:${port === 8080 ? 80 : port}"]`,
      needs.length && `    depends_on: [${needs.map((n) => service(n).name).join(', ')}]`,
    ]
      .filter(Boolean)
      .join('\n');
  });
  return `services:\n${blocks.join('\n')}`;
}

import { UNIVERSES } from '@/shared/siteMap.js';
import { createRandom } from '@/shared/lib/random.js';

// Le plan du site vu comme des notes reliées : l'accueil au centre, chaque
// univers autour, puis ses pages.
export function siteGraph() {
  const random = createRandom(11);
  const nodes = [];
  const links = [];
  const add = (page, size, parent) => {
    const node = {
      path: page.path,
      title: page.title,
      color: page.accent ?? '#ffffff',
      size,
      x: (random() - 0.5) * 500,
      y: (random() - 0.5) * 400,
      vx: 0,
      vy: 0,
    };
    nodes.push(node);
    if (parent) links.push([parent, node]);
    return node;
  };
  const home = add(UNIVERSES[0], 15);
  for (const universe of UNIVERSES.slice(1)) {
    const hub = add(universe, 10, home);
    universe.items?.forEach((item) => add(item, 6, hub));
  }
  return { nodes, links };
}

// Un pas de simulation : répulsion, ressorts, rappel au centre, frottement.
export function relax({ nodes, links }, held) {
  for (let i = 0; i < nodes.length; i++)
    for (let j = i + 1; j < nodes.length; j++) {
      const a = nodes[i];
      const b = nodes[j];
      const dx = a.x - b.x || 0.1;
      const dy = a.y - b.y;
      const d2 = Math.max(80, dx * dx + dy * dy);
      const f = 1500 / d2 / Math.sqrt(d2);
      a.vx += dx * f;
      a.vy += dy * f;
      b.vx -= dx * f;
      b.vy -= dy * f;
    }
  for (const [a, b] of links) {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const d = Math.hypot(dx, dy) || 1;
    const f = ((d - (a.size > 12 ? 165 : 78)) / d) * 0.03;
    a.vx += dx * f;
    a.vy += dy * f;
    b.vx -= dx * f;
    b.vy -= dy * f;
  }
  for (const n of nodes) {
    if (n === held) {
      n.vx = 0;
      n.vy = 0;
      continue;
    }
    n.vx = (n.vx - n.x * 0.0016) * 0.88;
    n.vy = (n.vy - n.y * 0.0026) * 0.88;
    n.x += n.vx;
    n.y += n.vy;
  }
}

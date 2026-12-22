// Une bille, des panneaux et deux portails. Unité : une case. L'axe y descend.
// '#' panneau sombre (refuse les portails)   'W' panneau blanc   '~' acide
// 'D' distributeur   'B' bouton   '.' vide
export const RADIUS = 0.38;
export const HALF = 0.95; // demi-longueur d'un portail
const GRAVITY = 17;
const MAX_SPEED = 30;
const STEP = 1 / 240;

export const CHAMBERS = [
  {
    title: 'Le raccourci',
    hint: 'La bille est à gauche, le bouton à droite. Un trou sous l’une, un trou au-dessus de l’autre.',
    map: [
      '################WWWW####',
      '#..D.......##..........#',
      '#..........##..........#',
      '#..........##..........#',
      '#..........##..........#',
      '#..........##..........#',
      '#..........##..........#',
      '#..........##..........#',
      '#..........##......B...#',
      '#WWWWWW#################',
    ],
  },
  {
    title: 'L’élan',
    hint: 'La vitesse survit au passage. Ce qui tombe vite ressort vite.',
    map: [
      '########################',
      'W...D..................#',
      'W......................#',
      'W......................#',
      'W......................#',
      'W......................#',
      'W......................#',
      'W......................#',
      'W..................B...#',
      'W................#######',
      '#.......#~~~~~~~~#######',
      '#WWWWWWW################',
    ],
  },
  {
    title: 'La chute sans fin',
    hint: 'Fais tomber la bille en boucle entre sol et plafond. Quand elle va assez vite, déplace un portail.',
    map: [
      '##WWWWWW################',
      'W...D..................#',
      'W......................#',
      'W......................#',
      'W......................#',
      'W..................B...#',
      'W................#######',
      '#.......#~~~~~~~~#######',
      '#WWWWWWW################',
    ],
  },
];

const solidAt = (map, x, y) => {
  const tile = map[y]?.[x];
  return tile === undefined || tile === '#' || tile === 'W';
};

// Faces blanches contiguës, fusionnées en segments où poser un portail.
export function findRuns(map) {
  const runs = [];
  const scan = (outer, inner, read) => {
    for (let a = 0; a < outer; a++) {
      let from = null;
      for (let b = 0; b <= inner; b++) {
        const ok = b < inner && read(a, b);
        if (ok && from === null) from = b;
        if (!ok && from !== null) {
          runs.push({ a, from, to: b, ...read.side });
          from = null;
        }
      }
    }
  };
  const H = map.length;
  const W = map[0].length;
  for (const n of [-1, 1]) {
    const flat = (y, x) => map[y][x] === 'W' && !solidAt(map, x, y + n) && y + n >= 0 && y + n < H;
    flat.side = { nx: 0, ny: n };
    scan(H, W, flat);
    const wall = (x, y) => map[y][x] === 'W' && !solidAt(map, x + n, y) && x + n >= 0 && x + n < W;
    wall.side = { nx: n, ny: 0 };
    scan(W, H, wall);
  }
  return runs.map(({ a, from, to, nx, ny }) => ({
    nx,
    ny,
    plane: a + (nx + ny > 0 ? 1 : 0),
    from,
    to,
  }));
}

// Portail au plus près du point visé, ou null si le panneau le refuse.
export function aimPortal(runs, x, y, other) {
  let best = null;
  for (const run of runs) {
    if (run.to - run.from < HALF * 2) continue;
    const along = run.nx ? y : x;
    const across = run.nx ? x : y;
    const at = Math.min(run.to - HALF, Math.max(run.from + HALF, along));
    const distance = Math.hypot(across - run.plane, at - along);
    if (distance > 1.6 || (best && best.distance <= distance)) continue;
    const portal = {
      nx: run.nx,
      ny: run.ny,
      x: run.nx ? run.plane : at,
      y: run.nx ? at : run.plane,
      distance,
    };
    const clash =
      other &&
      other.nx === portal.nx &&
      other.ny === portal.ny &&
      Math.hypot(other.x - portal.x, other.y - portal.y) < HALF * 2;
    if (!clash) best = portal;
  }
  return best;
}

export function createWorld(chamber) {
  const { map } = chamber;
  const find = (tile) => {
    const y = map.findIndex((row) => row.includes(tile));
    return { x: map[y].indexOf(tile) + 0.5, y: y + 0.5 };
  };
  const spawn = find('D');
  return {
    map,
    runs: findRuns(map),
    spawn,
    button: find('B'),
    ball: { ...spawn, vx: 0, vy: 0 },
    portals: [null, null],
    rest: 0,
    won: false,
    jumps: 0,
    lost: 0,
    acc: 0,
  };
}

// Position de la bille dans le repère d'un portail : distance au mur et
// décalage le long du portail.
const local = (ball, p) => ({
  out: (ball.x - p.x) * p.nx + (ball.y - p.y) * p.ny,
  side: p.nx ? ball.y - p.y : ball.x - p.x,
});

function through(ball, from, to) {
  const { out, side } = local(ball, from);
  const into = Math.max(3.2, -(ball.vx * from.nx + ball.vy * from.ny));
  const along = from.nx ? ball.vy : ball.vx;
  const depth = -out + 0.001;
  ball.x = to.x + to.nx * depth + (to.nx ? 0 : side);
  ball.y = to.y + to.ny * depth + (to.nx ? side : 0);
  ball.vx = to.nx * into + (to.nx ? 0 : along);
  ball.vy = to.ny * into + (to.nx ? along : 0);
}

function collide(world, ball) {
  for (let ty = Math.floor(ball.y - RADIUS); ty <= Math.floor(ball.y + RADIUS); ty++)
    for (let tx = Math.floor(ball.x - RADIUS); tx <= Math.floor(ball.x + RADIUS); tx++) {
      if (!solidAt(world.map, tx, ty)) continue;
      const dx = ball.x - Math.min(tx + 1, Math.max(tx, ball.x));
      const dy = ball.y - Math.min(ty + 1, Math.max(ty, ball.y));
      const d = Math.hypot(dx, dy);
      if (d >= RADIUS || d === 0) continue;
      const nx = dx / d;
      const ny = dy / d;
      ball.x += nx * (RADIUS - d);
      ball.y += ny * (RADIUS - d);
      const vn = ball.vx * nx + ball.vy * ny;
      if (vn < 0) {
        const bounce = vn < -2 ? 1.28 : 1;
        ball.vx -= bounce * vn * nx;
        ball.vy -= bounce * vn * ny;
        ball.vx *= 0.994;
      }
    }
}

function tick(world) {
  const { ball, portals, button } = world;
  ball.vy += GRAVITY * STEP;
  const speed = Math.hypot(ball.vx, ball.vy);
  if (speed > MAX_SPEED) {
    ball.vx *= MAX_SPEED / speed;
    ball.vy *= MAX_SPEED / speed;
  }
  ball.x += ball.vx * STEP;
  ball.y += ball.vy * STEP;

  let inside = false;
  if (portals[0] && portals[1]) {
    for (const i of [0, 1]) {
      const p = portals[i];
      const { out, side } = local(ball, p);
      const room = HALF - RADIUS;
      if (out > RADIUS || out < -RADIUS * 2 || Math.abs(side) > room + 0.12) continue;
      inside = true;
      const fix = Math.min(room, Math.max(-room, side)) - side;
      if (p.nx) ball.y += fix;
      else ball.x += fix;
      if (out < 0) {
        through(ball, p, portals[1 - i]);
        world.jumps += 1;
      }
      break;
    }
  }
  if (!inside) collide(world, ball);

  if (world.map[Math.floor(ball.y)]?.[Math.floor(ball.x)] === '~') {
    Object.assign(ball, world.spawn, { vx: 0, vy: 0 });
    world.lost += 1;
  }
  const pressed = Math.abs(ball.x - button.x) < 1 && Math.abs(ball.y - button.y) < 0.55;
  world.rest = pressed ? world.rest + STEP : 0;
  if (world.rest > 0.25) world.won = true;
}

export function advance(world, dt) {
  world.acc += Math.min(dt, 0.05);
  while (world.acc >= STEP) {
    tick(world);
    world.acc -= STEP;
  }
}

import { FIELD } from './deadeye.js';

const RIDGE = [0, 0.4, 0.9, 0.5, 1.1, 1.7, 1.2, 0.6, 0.9, 0.3, 0.7, 1.3, 0.8, 0.2, 0.5, 0.9, 0.4];

function ridge(ctx, base, height, color, shift = 0) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, FIELD.h);
  for (let i = 0; i <= 16; i++) ctx.lineTo(i, base - RIDGE[(i * 3 + shift) % 17] * height);
  ctx.lineTo(16, FIELD.h);
  ctx.fill();
}

// Le décor, en unités de terrain : un soleil rouge, des collines, une clôture.
export function backdrop(ctx) {
  const sky = ctx.createLinearGradient(0, 0, 0, 9);
  sky.addColorStop(0, '#8e0f12');
  sky.addColorStop(0.55, '#e0431b');
  sky.addColorStop(1, '#ffb52e');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 16, 9);
  ctx.fillStyle = '#ffd65a';
  ctx.beginPath();
  ctx.arc(8, 6.2, 2.5, 0, 7);
  ctx.fill();
  ridge(ctx, 7, 0.9, '#b32a16');
  ridge(ctx, 7.9, 0.7, '#5e0f0e', 5);
  ctx.fillStyle = '#150506';
  ctx.fillRect(0, 8.25, 16, 1);
  for (let x = 0.5; x < 16; x += 2.5) ctx.fillRect(x, 7.1, 0.16, 1.4);
  ctx.fillRect(0, 7.35, 16, 0.1);
  ctx.fillRect(0, 7.8, 16, 0.1);
}

export function bottle(ctx, b) {
  ctx.save();
  ctx.translate(b.x, b.y);
  ctx.rotate(b.turn);
  ctx.fillStyle = '#12201a';
  ctx.beginPath();
  ctx.roundRect(-0.2, -0.22, 0.4, 0.72, 0.08);
  ctx.roundRect(-0.075, -0.6, 0.15, 0.45, 0.04);
  ctx.fill();
  ctx.fillStyle = '#f3e6c8';
  ctx.fillRect(-0.2, -0.02, 0.4, 0.26);
  ctx.fillStyle = 'rgb(255 255 255 / 0.5)';
  ctx.fillRect(-0.14, -0.16, 0.05, 0.6);
  ctx.restore();
}

export function cross(ctx, b) {
  ctx.strokeStyle = '#ff1e1e';
  ctx.lineWidth = 0.13;
  ctx.beginPath();
  for (const s of [1, -1]) {
    ctx.moveTo(b.x - 0.3, b.y - 0.3 * s);
    ctx.lineTo(b.x + 0.3, b.y + 0.3 * s);
  }
  ctx.stroke();
}

export const shatter = (b) =>
  Array.from({ length: 16 }, (_, i) => {
    const a = (i / 16) * Math.PI * 2 + b.turn;
    const v = 2 + ((i * 7) % 5);
    return {
      x: b.x,
      y: b.y,
      vx: Math.cos(a) * v,
      vy: Math.sin(a) * v - 1.5,
      turn: a,
      size: 0.09 + ((i * 3) % 4) * 0.045,
      life: 1,
      color: i % 3 ? '#1d3a2d' : '#f3e6c8',
    };
  });

export function shards(ctx, list, dt) {
  for (const s of list) {
    s.life -= dt * 1.1;
    s.vy += 9 * dt;
    s.x += s.vx * dt;
    s.y += s.vy * dt;
    s.turn += dt * 9;
    ctx.save();
    ctx.globalAlpha = Math.max(0, s.life);
    ctx.translate(s.x, s.y);
    ctx.rotate(s.turn);
    ctx.fillStyle = s.color;
    ctx.beginPath();
    ctx.moveTo(-s.size, s.size);
    ctx.lineTo(s.size * 1.3, 0);
    ctx.lineTo(-s.size * 0.4, -s.size * 1.2);
    ctx.fill();
    ctx.restore();
  }
  return list.filter((s) => s.life > 0);
}

export function sight(ctx, { x, y }) {
  ctx.strokeStyle = '#fff';
  ctx.lineWidth = 0.05;
  ctx.beginPath();
  ctx.arc(x, y, 0.42, 0, 7);
  for (const [dx, dy] of [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ]) {
    ctx.moveTo(x + dx * 0.3, y + dy * 0.3);
    ctx.lineTo(x + dx * 0.62, y + dy * 0.62);
  }
  ctx.stroke();
}

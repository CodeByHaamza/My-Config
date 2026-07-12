import { useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  LabelList,
  ResponsiveContainer,
} from 'recharts';
import { gpuBenchmarks, gpuBenchCovers } from '../data/gpu.js';
import GameSelect from './GameSelect.jsx';
import TermTip from './TermTip.jsx';

// Palette validée (dataviz, fond #0a0a0f) : natif cyan-600, DLSS accent rose.
const COLOR_NATIF = '#0891b2';
const COLOR_DLSS = '#ff0080';

export default function FpsChart() {
  const [gameId, setGameId] = useState(gpuBenchmarks[0].id);
  const bench = gpuBenchmarks.find((b) => b.id === gameId);

  return (
    <div>
      <GameSelect
        label="Choisir un jeu"
        options={gpuBenchmarks.map(({ id, game, settings }) => ({
          id,
          name: game,
          meta: `Préréglage ${settings}`,
          cover: gpuBenchCovers[id],
        }))}
        value={gameId}
        onChange={setGameId}
      />

      <p className="mt-3 text-sm" style={{ color: 'var(--theme-text-muted)' }}>
        <strong className="text-slate-200">{bench.game}</strong> — préréglage {bench.settings}.{' '}
        {bench.note}
      </p>

      <div className="mt-4 h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={bench.data} barCategoryGap="25%" barGap={6}>
            <CartesianGrid vertical={false} stroke="#1e293b" />
            <XAxis
              dataKey="resolution"
              tick={{ fill: '#94a3b8', fontSize: 13 }}
              axisLine={{ stroke: '#334155' }}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: '#94a3b8', fontSize: 12 }}
              axisLine={false}
              tickLine={false}
              width={36}
              label={{
                value: 'FPS',
                angle: -90,
                position: 'insideLeft',
                fill: '#94a3b8',
                fontSize: 12,
              }}
            />
            <Tooltip
              cursor={{ fill: 'rgba(148, 163, 184, 0.08)' }}
              contentStyle={{
                backgroundColor: '#0f172a',
                border: '1px solid #334155',
                borderRadius: 8,
                color: '#e2e8f0',
              }}
              labelStyle={{ color: '#e2e8f0' }}
            />
            <Legend wrapperStyle={{ color: '#94a3b8' }} />
            <Bar name="Natif" dataKey="natif" fill={COLOR_NATIF} radius={[4, 4, 0, 0]}>
              <LabelList dataKey="natif" position="top" fill="#e2e8f0" fontSize={12} />
            </Bar>
            <Bar name="DLSS 4.5" dataKey="dlss" fill={COLOR_DLSS} radius={[4, 4, 0, 0]}>
              <LabelList dataKey="dlss" position="top" fill="#e2e8f0" fontSize={12} />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Légende vulgarisée */}
      <div
        className="mt-3 flex flex-col gap-1.5 text-sm"
        style={{ color: 'var(--theme-text-muted)' }}
      >
        <p>
          <span
            className="mr-1.5 inline-block h-3 w-3 rounded-sm align-[-1px]"
            style={{ backgroundColor: COLOR_NATIF }}
            aria-hidden="true"
          />
          <TermTip term="natif">Natif</TermTip> : la carte calcule chaque pixel elle-même, sans
          aide.
        </p>
        <p>
          <span
            className="mr-1.5 inline-block h-3 w-3 rounded-sm align-[-1px]"
            style={{ backgroundColor: COLOR_DLSS }}
            aria-hidden="true"
          />
          <TermTip term="dlss">DLSS 4.5</TermTip> : l&apos;IA de NVIDIA booste les{' '}
          <TermTip term="fps">FPS</TermTip> — jusqu&apos;à ×2,7 ici en 4K, sans perte visible.
        </p>
        <p className="text-xs">
          Moyennes arrondies de tests presse (TechPowerUp, Tom&apos;s Hardware) — DLSS en mode
          Qualité + Frame Generation. Les chiffres varient selon les scènes et les pilotes.
        </p>
      </div>

      {/* Alternative accessible au graphique */}
      <table className="sr-only">
        <caption>
          FPS moyens de {bench.game} ({bench.settings}) par résolution, natif contre DLSS 4.5
        </caption>
        <thead>
          <tr>
            <th scope="col">Résolution</th>
            <th scope="col">Natif</th>
            <th scope="col">DLSS 4.5</th>
          </tr>
        </thead>
        <tbody>
          {bench.data.map(({ resolution, natif, dlss }) => (
            <tr key={resolution}>
              <th scope="row">{resolution}</th>
              <td>{natif} FPS</td>
              <td>{dlss} FPS</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

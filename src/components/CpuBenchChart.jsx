import { useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  LabelList,
  Cell,
  ResponsiveContainer,
} from 'recharts';
import { cpuBenchmarks } from '../data/cpu.js';

// Benchmark comparatif : barres horizontales, le CPU du build (isMine) mis
// en avant en rose, les autres en cyan. Palette validée dataviz (#ff0080 /
// #0891b2 sur fond sombre). Sélecteur de test (jeu / création / mono-cœur).
const COLOR_MINE = '#ff0080';
const COLOR_OTHER = '#0891b2';

export default function CpuBenchChart() {
  const [metricId, setMetricId] = useState(cpuBenchmarks[0].id);
  const metric = cpuBenchmarks.find((m) => m.id === metricId);
  const data = [...metric.data].sort((a, b) => a.score - b.score); // recharts empile de bas en haut

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Choisir un type de test">
        {cpuBenchmarks.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            onClick={() => setMetricId(id)}
            aria-pressed={id === metricId}
            className={`cursor-pointer rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors duration-200 ${
              id === metricId
                ? 'border-pink-500 bg-pink-500/15 text-pink-300'
                : 'border-slate-700 text-slate-400 hover:border-slate-500 hover:text-slate-200'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="mt-4 h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{ left: 8, right: 32 }}>
            <CartesianGrid horizontal={false} stroke="#1e293b" />
            <XAxis
              type="number"
              domain={[0, 100]}
              tick={{ fill: '#94a3b8', fontSize: 12 }}
              axisLine={{ stroke: '#334155' }}
              tickLine={false}
            />
            <YAxis
              type="category"
              dataKey="cpu"
              width={148}
              tick={{ fill: '#cbd5e1', fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              cursor={{ fill: 'rgba(148, 163, 184, 0.08)' }}
              contentStyle={{
                backgroundColor: '#0f172a',
                border: '1px solid #334155',
                borderRadius: 8,
                color: '#e2e8f0',
              }}
              formatter={(value) => [`Indice ${value}`, 'Performance']}
            />
            <Bar dataKey="score" radius={[0, 4, 4, 0]} barSize={22} isAnimationActive={false}>
              {data.map((entry) => (
                <Cell key={entry.cpu} fill={entry.isMine ? COLOR_MINE : COLOR_OTHER} />
              ))}
              <LabelList dataKey="score" position="right" fill="#e2e8f0" fontSize={12} />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div
        className="mt-3 flex flex-col gap-1.5 text-sm leading-relaxed"
        style={{ color: 'var(--theme-text-muted)' }}
      >
        <p>
          <span
            className="mr-1.5 inline-block h-3 w-3 rounded-sm align-[-1px]"
            style={{ backgroundColor: COLOR_MINE }}
            aria-hidden="true"
          />
          Ma config (Ryzen 9 9950X3D) — comparée aux autres processeurs haut de gamme (en cyan).
        </p>
        <p>{metric.note}</p>
        <p className="text-xs">
          Indice relatif (100 = le meilleur du comparatif). Moyennes indicatives de tests presse,
          variables selon les jeux/logiciels.
        </p>
      </div>

      {/* Alternative accessible au graphique */}
      <table className="sr-only">
        <caption>
          {metric.label} — indice de performance relatif par processeur (100 = meilleur)
        </caption>
        <thead>
          <tr>
            <th scope="col">Processeur</th>
            <th scope="col">Indice</th>
          </tr>
        </thead>
        <tbody>
          {metric.data.map(({ cpu, score }) => (
            <tr key={cpu}>
              <th scope="row">{cpu}</th>
              <td>{score}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

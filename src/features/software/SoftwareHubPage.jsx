import { useRef } from 'react';
import { Link } from 'react-router-dom';
import AppIcon from '@/shared/ui/AppIcon.jsx';
import { SOFTWARE } from '@/shared/siteMap.js';

// Une planche de tuiles qui gonfle autour du pointeur, comme un dock en deux
// dimensions. Les tailles passent par des variables CSS, sans rendu React.
export default function SoftwareHubPage() {
  const grid = useRef(null);

  const swell = (event) => {
    for (const tile of grid.current.children) {
      const rect = tile.getBoundingClientRect();
      const d = Math.hypot(
        event.clientX - rect.left - rect.width / 2,
        event.clientY - rect.top - rect.height / 2,
      );
      tile.style.setProperty('--near', Math.max(0, 1 - d / 420).toFixed(3));
    }
  };
  const rest = () => {
    for (const tile of grid.current.children) tile.style.setProperty('--near', 0);
  };

  return (
    <div className="mx-auto max-w-7xl px-5 pt-28 pb-24 sm:px-10">
      <h1 className="font-display text-[clamp(2.8rem,8vw,7.5rem)] text-white uppercase">
        Ce qui tourne dessus
      </h1>
      <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-300">
        Mes outils de tous les jours. Chacun a sa page, et chaque page a quelque chose à essayer.
      </p>
      <ul
        ref={grid}
        onPointerMove={swell}
        onPointerLeave={rest}
        className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
      >
        {SOFTWARE.map((app, i) => (
          <li
            key={app.id}
            className={`hero-in ${i === 0 ? 'sm:col-span-2' : ''}`}
            style={{ '--accent': app.accent, animationDelay: `${i * 45}ms` }}
          >
            <Link
              to={app.path}
              className="group relative flex h-full min-h-52 flex-col justify-between overflow-hidden rounded-[2rem] p-6 transition-colors duration-300"
              style={{
                background:
                  'color-mix(in oklab, var(--accent) calc(7% + var(--near, 0) * 70%), #0b0d11)',
                transform: 'scale(calc(0.96 + var(--near, 0) * 0.06))',
              }}
            >
              <AppIcon
                id={app.id}
                className="h-16 w-16 origin-top-left text-accent"
                style={{
                  transform: 'scale(calc(1 + var(--near, 0) * 0.5))',
                  color: 'color-mix(in oklab, white calc(var(--near, 0) * 100%), var(--accent))',
                }}
              />
              <span>
                <span className="font-display block text-xl text-white">{app.title}</span>
                <span className="mt-1 block leading-snug text-white/80">{app.pitch}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

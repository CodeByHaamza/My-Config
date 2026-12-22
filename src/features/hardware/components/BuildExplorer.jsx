import { asset } from '@/shared/lib/asset.js';
import { Suspense, lazy, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { HARDWARE, byId } from '@/shared/siteMap.js';
import { useMode3D } from '@/shared/hooks/useMode3D.js';

const BuildStage = lazy(() => import('@/features/hardware/scenes/BuildStage.jsx'));

// Le PC ouvert et la liste de ses pièces, liés : survoler l'un éclaire l'autre.
export default function BuildExplorer({ items = HARDWARE, className = '', children }) {
  const [hovered, setHovered] = useState(null);
  const navigate = useNavigate();
  const { mode } = useMode3D();
  const active = hovered && byId(items, hovered);

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={active && { '--accent': active.accent }}
    >
      {mode === '3d' ? (
        <Suspense fallback={null}>
          <BuildStage
            className="absolute inset-0"
            accent="#c2d8ff"
            accent2="#ff4d6d"
            hovered={hovered}
            onHover={setHovered}
            onPick={(id) => navigate(byId(HARDWARE, id).path)}
          />
        </Suspense>
      ) : (
        <img
          src={asset('/assets/posters/case_shadow_base.webp')}
          alt="Le boîtier du PC"
          className="mx-auto w-full max-w-lg opacity-80"
        />
      )}
      <div className="pointer-events-none relative z-10 ml-auto flex flex-col justify-center px-6 pb-10 lg:h-full lg:w-[38%] lg:pr-16 lg:pb-0">
        {children}
        <ul className="pointer-events-auto mt-6" onMouseLeave={() => setHovered(null)}>
          {items.map((item) => (
            <li key={item.id} className="border-t border-line last:border-b">
              <Link
                to={item.path}
                onMouseEnter={() => setHovered(item.id)}
                onFocus={() => setHovered(item.id)}
                onBlur={() => setHovered(null)}
                style={{ '--accent': item.accent }}
                className={`flex items-baseline justify-between gap-4 py-2 transition-[padding,color] duration-200 ${
                  hovered === item.id ? 'pl-3 text-accent' : 'text-white'
                }`}
              >
                <span>
                  <span className="font-display block text-base uppercase">{item.title}</span>
                  <span className="block text-sm text-muted">{item.model}</span>
                </span>
                <span className="font-tech shrink-0 text-sm text-slate-300">{item.price}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

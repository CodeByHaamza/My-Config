import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PERIPHERALS } from '@/shared/siteMap.js';

// Quatre grands panneaux : celui qu'on vise s'ouvre, sa pièce se démonte.
export default function PeripheralsHubPage() {
  const [active, setActive] = useState('clavier');
  return (
    <div className="flex min-h-screen flex-col pt-14">
      <h1 className="font-display px-6 pt-6 pb-6 text-[clamp(2.6rem,7vw,6.5rem)] text-white uppercase sm:px-10">
        Sous les mains
      </h1>
      <ul className="flex flex-1 flex-col md:flex-row">
        {PERIPHERALS.map((item) => {
          const open = active === item.id;
          return (
            <li
              key={item.id}
              className="min-h-64 border-t border-line transition-[flex-grow] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] md:border-l"
              style={{ '--accent': item.accent, flexGrow: open ? 3.2 : 1, flexBasis: 0 }}
            >
              <Link
                to={item.path}
                onMouseEnter={() => setActive(item.id)}
                onFocus={() => setActive(item.id)}
                className="group relative flex h-full flex-col justify-end overflow-hidden p-6"
              >
                <span
                  aria-hidden="true"
                  className={`absolute inset-0 bg-[radial-gradient(70%_55%_at_50%_45%,color-mix(in_oklab,var(--accent)_34%,transparent),transparent)] transition-opacity duration-700 ${open ? 'opacity-100' : 'opacity-0'}`}
                />
                <img
                  src={item.poster}
                  alt=""
                  className={`absolute top-[42%] left-1/2 w-[34rem] max-w-none -translate-x-1/2 -translate-y-1/2 transition duration-700 ease-out ${open ? 'scale-110' : 'scale-75 opacity-60'}`}
                />
                <span className="relative">
                  <span className="font-display block text-2xl whitespace-nowrap text-white uppercase group-hover:text-accent lg:text-3xl">
                    {item.title}
                  </span>
                  <span
                    className={`mt-1 block text-sm text-slate-300 transition-opacity duration-500 ${open ? '' : 'md:opacity-0'}`}
                  >
                    {item.model}
                    <br />
                    {item.spec}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

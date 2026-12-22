import { useEffect, useState } from 'react';

// Navigation de sections collante (desktop) : des points qui suivent le scroll
// et permettent de sauter à chaque section. `sections` = [{ id, label }] ; les
// `id` doivent correspondre aux <section id="..."> de la page.
export default function SectionNav({ sections }) {
  const [active, setActive] = useState(null);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
          // Au-dessus de la première section, on est dans la scène 3D : on s'efface.
          else if (entry.target.id === sections[0].id && entry.boundingClientRect.top > 0)
            setActive(null);
        }
      },
      // La section « active » est celle qui croise la bande centrale de l'écran.
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
    );
    const els = sections.map((s) => document.getElementById(s.id)).filter(Boolean);
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sections]);

  const handleClick = (event, id) => {
    event.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <nav
      aria-label="Sections de la page"
      className={`fixed top-1/2 right-6 z-30 hidden -translate-y-1/2 transition-opacity duration-300 xl:block ${
        active ? '' : 'pointer-events-none opacity-0'
      }`}
    >
      <ul className="flex list-none flex-col gap-3 p-0">
        {sections.map(({ id, label }) => {
          const isActive = id === active;
          return (
            <li key={id} className="group flex items-center justify-end gap-2">
              <span
                className={`pointer-events-none bg-ink/90 px-2 py-1 text-xs font-semibold whitespace-nowrap text-slate-200 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100`}
              >
                {label}
              </span>
              <a
                href={`#${id}`}
                onClick={(event) => handleClick(event, id)}
                aria-current={isActive ? 'true' : undefined}
                aria-label={label}
                className={`block h-3 w-3 rounded-full border transition-all duration-200 ${
                  isActive
                    ? 'scale-125 border-accent bg-accent'
                    : 'border-white/30 bg-white/10 hover:border-accent'
                }`}
              />
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

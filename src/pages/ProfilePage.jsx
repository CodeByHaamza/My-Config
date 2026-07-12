import GlowCard from '../components/GlowCard.jsx';
import Reveal from '../components/Reveal.jsx';

// Page Profil / À propos — les liens et la bio sont des placeholders à
// personnaliser (voir TODO.md section 5).
const STACK = [
  'React',
  'Three.js',
  'Tailwind CSS',
  'JavaScript',
  'Unity',
  'Blender',
  'Git & CI/CD',
  'WSL / Linux',
];

const SOCIALS = [
  {
    label: 'GitHub',
    href: 'https://github.com/HamzaKarrouchi',
    icon: (
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.1.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.58 9.58 0 0 1 5 0c1.91-1.3 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.6 1.03 2.69 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85V21c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
    ),
  },
  {
    label: 'LinkedIn',
    href: '#',
    icon: <path d="M6.5 8.5v11M6.5 5.4v.1M11 19.5v-6a3 3 0 0 1 6 0v6M11 8.5v2" strokeWidth="2" />,
  },
  {
    label: 'CV (PDF)',
    href: '#',
    icon: <path d="M6 2h9l5 5v15H6zM15 2v5h5M9 13h8M9 17h8" />,
  },
  {
    label: 'Contact',
    href: 'mailto:hamza.karrouchi.dev@gmail.com',
    icon: <path d="M3 6h18v12H3zM3 7l9 6 9-6" />,
  },
];

export default function ProfilePage() {
  return (
    <div className="relative overflow-hidden">
      <div className="glow-orb glow-orb-gold -top-24 right-[15%] h-80 w-80" aria-hidden="true" />
      <div className="glow-orb glow-orb-pink top-[28rem] -left-24 h-72 w-72" aria-hidden="true" />

      <section className="relative mx-auto max-w-4xl px-6 py-16">
        {/* ── Identité ── */}
        <header className="hero-in flex flex-col items-center text-center">
          <div className="flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-pink-500 via-orange-400 to-teal-400 p-1">
            <div className="flex h-full w-full items-center justify-center rounded-full bg-[#131318]">
              <span className="font-display text-4xl font-black text-white">H</span>
            </div>
          </div>
          <h1 className="font-display mt-6 text-4xl font-black uppercase sm:text-5xl">Hamza</h1>
          <p className="mt-2 text-lg font-semibold" style={{ color: 'var(--theme-accent)' }}>
            Développeur · passionné de hardware et de 3D
          </p>
          <p className="mt-4 max-w-xl leading-relaxed" style={{ color: 'var(--theme-text-muted)' }}>
            Bienvenue sur My Config, mon portfolio interactif.
            <br />
            J&apos;y mets en scène mon PC pièce par pièce — de la RTX 5080 au boîtier — avec du
            React, du Three.js et beaucoup de soin.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {SOCIALS.map(({ label, href, icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noreferrer' : undefined}
                className="flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-100 transition-colors duration-200 hover:border-amber-400/60 hover:text-amber-200"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  {icon}
                </svg>
                {label}
              </a>
            ))}
          </div>
        </header>

        {/* ── Stack ── */}
        <Reveal className="mt-16">
          <h2 className="font-display text-center text-xl font-bold uppercase">Ma stack</h2>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {STACK.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-sm font-semibold text-slate-100"
              >
                {tech}
              </span>
            ))}
          </div>
        </Reveal>

        {/* ── Pourquoi ce site ── */}
        <Reveal className="mt-14">
          <GlowCard className="bg-white/[0.03]" contentClassName="p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold uppercase">Pourquoi ce site ?</h2>
            <div
              className="mt-4 space-y-3 leading-relaxed"
              style={{ color: 'var(--theme-text-muted)' }}
            >
              <p>
                Monter cette config a été un projet en soi : des semaines de recherches, de
                comparatifs et de choix assumés.
              </p>
              <p>
                Plutôt qu&apos;un simple tableau de specs, j&apos;ai voulu en faire une vitrine
                vivante — chaque composant a sa page, sa mise en scène 3D et ses explications
                accessibles à tous.
              </p>
              <p>
                C&apos;est aussi une démonstration de ce que je sais faire : React, Three.js,
                data-viz, accessibilité et CI/CD, le tout sur un vrai sujet qui me passionne.
              </p>
            </div>
          </GlowCard>
        </Reveal>
      </section>
    </div>
  );
}

import { Link } from 'react-router-dom';
import GlowCard from '../components/GlowCard.jsx';
import MeshGlowBackground from '../components/MeshGlowBackground.jsx';
import Reveal from '../components/Reveal.jsx';
import { useIsMobile } from '../hooks/useIsMobile.js';

const HIGHLIGHTS = ['Ryzen 9 9950X3D', 'RTX 5080', '32 Go DDR5 6000', '4 To NVMe'];

const UNIVERSES = [
  {
    to: '/composants',
    title: 'Composants',
    description: 'CPU, GPU, RAM, watercooling… chaque pièce du build mise en scène en 3D.',
    accent: 'from-pink-500 to-orange-400',
    icon: (
      <path d="M9 3v2M15 3v2M9 19v2M15 19v2M3 9h2M3 15h2M19 9h2M19 15h2M7 7h10v10H7zM10 10h4v4h-4z" />
    ),
  },
  {
    to: '/peripheriques',
    title: 'Périphériques',
    description: 'Écrans, clavier analogique, souris 25 600 DPI — le poste de combat complet.',
    accent: 'from-orange-400 to-teal-400',
    icon: <path d="M4 5h16v10H4zM8 19h8M12 15v4" />,
  },
  {
    to: '/jeux',
    title: 'Jeux',
    description: 'Cyberpunk, Red Dead 2, RE Village — une ambiance dédiée par univers.',
    accent: 'from-teal-400 to-violet-500',
    icon: (
      <path d="M6 9h4M8 7v4M15 8h.01M17.5 10h.01M5 8c-1.5 4-2.5 8-1 9s3.5-1 4.5-3h7c1 2 3 4 4.5 3s.5-5-1-9c-1-2.5-2-3-4-3H9C7 5 6 5.5 5 8Z" />
    ),
  },
  {
    to: '/logiciels',
    title: 'Logiciels',
    description: 'Windows 11, VS Code, Unity, Blender — l’outillage du quotidien.',
    accent: 'from-violet-500 to-pink-500',
    icon: <path d="M8 9l-4 3 4 3M16 9l4 3-4 3M13 5l-2 14" />,
  },
];

export default function HomePage() {
  const isMobile = useIsMobile();

  return (
    <div>
      {/* ── Hero ── */}
      <section className="relative overflow-hidden">
        {!isMobile && <MeshGlowBackground />}
        <div className="glow-orb glow-orb-pink -top-24 -left-24 h-96 w-96" aria-hidden="true" />
        <div className="glow-orb glow-orb-cyan -right-24 top-40 h-80 w-80" aria-hidden="true" />

        <div className="relative mx-auto flex min-h-[calc(100vh-57px)] max-w-5xl flex-col items-center justify-center px-6 py-20 text-center">
          <p
            className="hero-in rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold tracking-[0.25em] text-slate-200 uppercase"
            style={{ animationDelay: '0ms' }}
          >
            RIG Showcase
          </p>
          <h1
            className="font-display hero-in mt-6 bg-gradient-to-r from-pink-500 via-orange-400 to-teal-400 bg-clip-text text-5xl font-black text-transparent uppercase drop-shadow-[0_0_25px_rgba(255,0,128,0.35)] sm:text-7xl"
            style={{ animationDelay: '120ms' }}
          >
            My Config
          </h1>
          <p
            className="hero-in mt-6 max-w-2xl text-lg leading-relaxed"
            style={{ color: 'var(--theme-text-muted)', animationDelay: '240ms' }}
          >
            La vitrine interactive de mon PC gaming.
            <br />
            Chaque composant, chaque périphérique et chaque jeu favori a sa propre mise en scène 3D.
          </p>

          <div
            className="hero-in mt-8 flex flex-wrap items-center justify-center gap-2"
            style={{ animationDelay: '360ms' }}
          >
            {HIGHLIGHTS.map((label) => (
              <span
                key={label}
                className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-sm font-semibold text-slate-100"
              >
                {label}
              </span>
            ))}
          </div>

          <div
            className="hero-in mt-10 flex flex-col items-center gap-3 sm:flex-row"
            style={{ animationDelay: '480ms' }}
          >
            <Link
              to="/composants"
              className="cursor-pointer rounded-lg bg-gradient-to-r from-pink-600 to-violet-600 px-7 py-3 font-bold text-white shadow-[0_0_30px_rgba(255,0,128,0.4)] transition-all duration-200 hover:shadow-[0_0_45px_rgba(255,0,128,0.6)]"
            >
              Explorer le build →
            </Link>
            <Link
              to="/composants/gpu"
              className="cursor-pointer rounded-lg border border-white/20 bg-white/5 px-7 py-3 font-bold text-slate-100 transition-colors duration-200 hover:border-white/40 hover:bg-white/10"
            >
              La vitrine RTX 5080
            </Link>
          </div>
        </div>
      </section>

      {/* ── Univers ── */}
      <section className="relative mx-auto max-w-6xl px-6 pb-24" aria-labelledby="universes-title">
        <Reveal>
          <h2
            id="universes-title"
            className="font-display text-center text-2xl font-bold uppercase"
          >
            4 univers à explorer
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {UNIVERSES.map(({ to, title, description, accent, icon }, index) => (
            <Reveal key={to} delay={index * 100} className="h-full">
              <GlowCard className="h-full bg-white/[0.03]">
                <Link to={to} className="block h-full cursor-pointer p-6">
                  <span
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-lg bg-gradient-to-br ${accent} text-white`}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-6 w-6"
                      aria-hidden="true"
                    >
                      {icon}
                    </svg>
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-white">{title}</h3>
                  <p
                    className="mt-2 text-sm leading-relaxed"
                    style={{ color: 'var(--theme-text-muted)' }}
                  >
                    {description}
                  </p>
                  <p className="mt-4 text-sm font-semibold text-slate-200">Explorer →</p>
                </Link>
              </GlowCard>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}

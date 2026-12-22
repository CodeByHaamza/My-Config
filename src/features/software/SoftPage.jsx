import PageNav from '@/shared/layout/PageNav.jsx';
import AppIcon from '@/shared/ui/AppIcon.jsx';
import { SOFTWARE, byId } from '@/shared/siteMap.js';

// Page type d'une appli : son logo en très grand, une phrase, puis tout de
// suite quelque chose à manipuler.
export default function SoftPage({ id, title, intro, children, note }) {
  const app = byId(SOFTWARE, id);
  return (
    <div className="overflow-x-clip">
      <div className="relative mx-auto max-w-7xl px-5 pt-28 sm:px-10">
        <AppIcon
          id={id}
          className="hero-in pointer-events-none absolute -top-10 -right-24 h-[34rem] w-[34rem] text-accent opacity-[0.13]"
        />
        <header className="relative">
          <p className="hero-in flex items-center gap-3 text-lg font-bold text-accent">
            <AppIcon id={id} className="h-7 w-7" />
            {app.title}
          </p>
          <h1
            className="font-display hero-in mt-5 max-w-[15ch] text-[clamp(2.6rem,7vw,6.4rem)] text-white uppercase"
            style={{ animationDelay: '80ms' }}
          >
            {title}
          </h1>
          <p
            className="hero-in mt-6 max-w-2xl text-lg leading-relaxed text-slate-300"
            style={{ animationDelay: '160ms' }}
          >
            {intro}
          </p>
        </header>
        <div className="hero-in relative mt-12" style={{ animationDelay: '240ms' }}>
          {children}
        </div>
        {note && <p className="mt-6 max-w-2xl leading-relaxed text-muted">{note}</p>}
      </div>
      <PageNav items={SOFTWARE} current={id} hub="/logiciels" hubTitle="Tous les logiciels" />
    </div>
  );
}

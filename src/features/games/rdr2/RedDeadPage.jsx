import '@fontsource/rye/400.css';
import '@fontsource/special-elite/400.css';
import './rdr2.css';
import { MEDIA } from '@/shared/gameMedia.js';
import GameLogo from '../GameLogo.jsx';
import GameFooter from '../GameFooter.jsx';
import ShootingRange from './ShootingRange.jsx';
import Trail from './Trail.jsx';

export default function RedDeadPage() {
  return (
    <div className="rd">
      <header className="relative h-screen min-h-[36rem] overflow-hidden">
        <img
          src={MEDIA.rdr2.hero}
          alt="Un hors-la-loi braque son revolver devant un soleil couchant"
          className="absolute inset-0 h-full w-full object-cover object-[76%_50%]"
        />
        <div className="absolute inset-x-5 bottom-[8vh] sm:inset-x-14 md:top-[24vh] md:bottom-auto">
          <h1 className="hero-in">
            <GameLogo id="rdr2" alt="Red Dead Redemption 2" className="w-[min(86vw,40rem)]" />
          </h1>
          <p className="rd-note hero-in mt-6 max-w-md bg-black/80 p-5 text-xl leading-snug md:bg-transparent md:p-0 md:text-2xl">
            Le seul jeu où j’ai mis vingt minutes à traverser une rue parce que tout le monde me
            disait bonjour.
          </p>
        </div>
      </header>
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-10" aria-labelledby="rd-range">
        <h2 id="rd-range">Au ralenti</h2>
        <p className="rd-note mt-5 mb-10 max-w-2xl text-xl leading-relaxed">
          Quand le cœur ralentit, le monde aussi. Cinq volées de bouteilles, un barillet, et le
          temps de bien viser.
        </p>
        <ShootingRange />
      </section>
      <Trail />
      <GameFooter id="rdr2" credit="Rockstar Games" />
    </div>
  );
}

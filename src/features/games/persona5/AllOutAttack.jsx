import { useEffect, useState } from 'react';
import { MEDIA, sceneOf } from '@/shared/gameMedia.js';
import { ELEMENTS, SHADOWS, isHoldUp, newBattle, strike } from './battle.js';

// Images personnelles déposées dans ./cibles (voir LISEZMOI.md), sinon capture.
const CUSTOM = Object.entries(
  import.meta.glob('./cibles/cible_*.{png,webp,jpg}', {
    eager: true,
    query: '?url',
    import: 'default',
  }),
);
const customImage = (n) => CUSTOM.find(([path]) => path.includes(`cible_${n}.`))?.[1];

function Shadow({ shadow, number, down, shake, active, onSelect }) {
  const custom = customImage(number);
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={active}
      disabled={down}
      className={`p5-shadow ${down ? 'is-down' : ''} ${active ? 'is-active' : ''}`}
    >
      <img
        key={shake}
        src={custom ?? sceneOf('p5r', shadow.scene)}
        alt=""
        className={`p5-target ${custom ? 'is-custom' : ''} ${shake ? 'p5-miss' : ''}`}
      />
      <span className="block text-2xl">{shadow.name}</span>
      <span className="block text-lg text-white/80">{down ? 'À terre' : shadow.hint}</span>
    </button>
  );
}

function Finisher({ onEnd }) {
  useEffect(() => {
    const onKey = (event) => event.key === 'Escape' && onEnd();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onEnd]);
  return (
    <div className="p5-finisher" role="dialog" aria-label="Attaque générale">
      <span className="p5-rays" aria-hidden="true" />
      {Array.from({ length: 14 }, (_, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="p5-slash"
          style={{ '--a': `${(i * 47) % 180}deg`, '--y': `${8 + ((i * 37) % 84)}%`, '--n': i }}
        />
      ))}
      <div className="p5-final">
        <img src={MEDIA.p5r.hero} alt="" />
        <p className="p5-final-word">Le spectacle est terminé</p>
        <button
          type="button"
          autoFocus
          onClick={onEnd}
          className="p5-button absolute right-[6%] bottom-[8%]"
        >
          Reprendre
        </button>
      </div>
    </div>
  );
}

export default function AllOutAttack() {
  const [battle, setBattle] = useState(newBattle);
  const [target, setTarget] = useState(SHADOWS[0].id);
  const [finishing, setFinishing] = useState(false);
  const holdUp = isHoldUp(battle);
  const { last } = battle;

  const cast = (element) => {
    const next = strike(battle, target, element);
    setBattle(next);
    if (next.last.hit) {
      const alive = SHADOWS.find((s) => !next.down.includes(s.id));
      if (alive) setTarget(alive.id);
    }
  };

  return (
    <div>
      <div className="grid gap-6 sm:grid-cols-3">
        {SHADOWS.map((shadow, i) => (
          <Shadow
            key={shadow.id}
            shadow={shadow}
            number={i + 1}
            down={battle.down.includes(shadow.id)}
            active={target === shadow.id && !holdUp}
            shake={last && !last.hit && last.shadowId === shadow.id ? last.turn : 0}
            onSelect={() => setTarget(shadow.id)}
          />
        ))}
      </div>
      <div className="mt-10 flex min-h-20 flex-wrap items-center gap-4">
        {holdUp ? (
          <button
            type="button"
            onClick={() => setFinishing(true)}
            className="p5-button p5-pulse text-4xl"
          >
            Attaque générale
          </button>
        ) : (
          ELEMENTS.map((element) => (
            <button
              key={element.id}
              type="button"
              onClick={() => cast(element.id)}
              className="p5-chip bg-black text-2xl text-white"
              style={{ borderBottom: `6px solid ${element.color}` }}
            >
              {element.name}
            </button>
          ))
        )}
        <p className="text-2xl" aria-live="polite">
          {holdUp
            ? 'Elles sont toutes à terre.'
            : last && (last.hit ? 'Faiblesse ! Encore un tour.' : 'Aucun effet. Regarde bien.')}
        </p>
      </div>
      {finishing && (
        <Finisher
          onEnd={() => {
            setFinishing(false);
            setBattle(newBattle());
            setTarget(SHADOWS[0].id);
          }}
        />
      )}
    </div>
  );
}

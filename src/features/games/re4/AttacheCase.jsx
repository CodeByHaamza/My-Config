import { useCallback, useEffect, useRef, useState } from 'react';
import {
  COLS,
  ITEMS,
  ROWS,
  canPlace,
  footprint,
  isFull,
  itemById,
  place,
  solve,
  usedCells,
} from './inventory.js';

// Les mots du bagagiste, écrits sur l'étiquette de la valise.
const LINES = {
  start: 'Neuf objets, une seule valise. À vous de jouer.',
  turned: 'De travers, ça passe souvent mieux.',
  blocked: 'Ça ne ferme pas. Essayez ailleurs.',
  half: 'Plus de la moitié est rangée. Le plus dur commence.',
  full: 'Tout rentre. 4 470 € de matériel dans un seul bagage : bon voyage.',
  help: 'Rangé par le bagagiste. On ne dira rien.',
};

function Art({ id, turned }) {
  const { image, name } = itemById(id);
  return (
    <span className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
      <img
        src={image}
        alt={name}
        draggable="false"
        className="max-w-none object-contain"
        style={{
          width: turned ? '150%' : '118%',
          transform: turned ? 'rotate(90deg)' : undefined,
        }}
      />
    </span>
  );
}

export default function AttacheCase() {
  const [placed, setPlaced] = useState({});
  const [held, setHeld] = useState(null); // { id, turned }
  const [cell, setCell] = useState(null); // case survolée ou choisie au clavier
  const [line, setLine] = useState('start');
  const [dragging, setDragging] = useState(null); // position du pointeur
  const grid = useRef(null);
  const full = isFull(placed);

  const grab = (id) => {
    const turned = placed[id]?.turned ?? false;
    setPlaced((all) => Object.fromEntries(Object.entries(all).filter(([key]) => key !== id)));
    setHeld({ id, turned });
    setCell(placed[id] ? { x: placed[id].x, y: placed[id].y } : { x: 0, y: 0 });
  };

  const turn = useCallback(() => {
    setHeld((h) => h && { ...h, turned: !h.turned });
    setLine('turned');
  }, []);

  const drop = useCallback(
    (at) => {
      if (!held || !at) return;
      const next = place(placed, held.id, at.x, at.y, held.turned);
      if (next === placed) {
        setLine('blocked');
        return;
      }
      setPlaced(next);
      setHeld(null);
      setCell(null);
      if (isFull(next)) setLine('full');
      else if (usedCells(next) > 34) setLine('half');
    },
    [held, placed],
  );

  // Pièce tenue : le coin haut gauche suit le pointeur, centré sur la pièce.
  const cellAt = useCallback(
    (clientX, clientY) => {
      if (!held) return null;
      const rect = grid.current.getBoundingClientRect();
      const unit = rect.width / COLS;
      const { w, h } = footprint(held.id, held.turned);
      const x = Math.round((clientX - rect.left) / unit - w / 2);
      const y = Math.round((clientY - rect.top) / unit - h / 2);
      if (x < -w || y < -h || x > COLS || y > ROWS) return null;
      return {
        x: Math.min(COLS - w, Math.max(0, x)),
        y: Math.min(ROWS - h, Math.max(0, y)),
      };
    },
    [held],
  );

  useEffect(() => {
    if (!held) return undefined;
    const move = (event) => {
      setDragging({ x: event.clientX, y: event.clientY });
      setCell(cellAt(event.clientX, event.clientY));
    };
    const up = (event) => {
      const at = cellAt(event.clientX, event.clientY);
      if (at) drop(at);
      setDragging(null);
    };
    const key = (event) => {
      const step = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[
        event.key
      ];
      if (step) {
        event.preventDefault();
        const { w, h } = footprint(held.id, held.turned);
        setCell((c) => ({
          x: Math.min(COLS - w, Math.max(0, (c?.x ?? 0) + step[0])),
          y: Math.min(ROWS - h, Math.max(0, (c?.y ?? 0) + step[1])),
        }));
      } else if (event.key.toLowerCase() === 'r') {
        turn();
      } else if (event.key === 'Enter') {
        event.preventDefault();
        drop(cell);
      } else if (event.key === 'Escape') {
        setHeld(null);
      }
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    window.addEventListener('keydown', key);
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('keydown', key);
    };
  }, [held, cell, cellAt, drop, turn]);

  const pickUp = (id) => ({
    onPointerDown: (event) => {
      event.preventDefault();
      event.stopPropagation();
      event.currentTarget.releasePointerCapture?.(event.pointerId);
      grab(id);
      setDragging({ x: event.clientX, y: event.clientY });
    },
    onContextMenu: (event) => event.preventDefault(),
    onKeyDown: (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        event.stopPropagation();
        event.nativeEvent.stopImmediatePropagation();
        grab(id);
      }
    },
  });

  const ghost = held && cell && { ...cell, ...footprint(held.id, held.turned) };
  const fits = ghost && canPlace(placed, held.id, ghost.x, ghost.y, held.turned);
  const box = ({ x, y, w, h }) => ({
    left: `${(x / COLS) * 100}%`,
    top: `${(y / ROWS) * 100}%`,
    width: `${(w / COLS) * 100}%`,
    height: `${(h / ROWS) * 100}%`,
  });

  return (
    <div className="select-none">
      <div className="grid items-start gap-8 lg:grid-cols-[1.7fr_1fr]">
        <div className="re-case">
          <div
            ref={grid}
            className="re-grid relative touch-none"
            style={{ aspectRatio: `${COLS} / ${ROWS}` }}
            role="group"
            aria-label="Intérieur de la mallette"
          >
            {Object.entries(placed).map(([id, at]) => (
              <button
                key={id}
                type="button"
                {...pickUp(id)}
                aria-label={`${itemById(id).name}, rangé. Reprendre`}
                className="re-item absolute cursor-grab"
                style={box({ ...at, ...footprint(id, at.turned) })}
              >
                <Art id={id} turned={at.turned} />
              </button>
            ))}
            {ghost && (
              <span
                className={`pointer-events-none absolute z-10 border-2 ${fits ? 'border-[#9ec27a] bg-[#9ec27a]/20' : 'border-[#c0382b] bg-[#c0382b]/30'}`}
                style={box(ghost)}
              >
                {!dragging && <Art id={held.id} turned={held.turned} />}
              </span>
            )}
          </div>
        </div>

        <div>
          <p className="re-tag re-type" aria-live="polite">
            {LINES[line]}
          </p>
          <ul className="mt-8 grid grid-cols-3 gap-2">
            {ITEMS.filter(({ id }) => !placed[id] && held?.id !== id).map(({ id, name, w, h }) => (
              <li key={id}>
                <button
                  type="button"
                  {...pickUp(id)}
                  className="re-slot relative block aspect-square w-full cursor-grab touch-none"
                  aria-label={`${name}, ${w} par ${h} cases. Prendre`}
                >
                  <Art id={id} />
                  <span className="absolute right-1.5 bottom-1 text-sm text-white/80">
                    {w}×{h}
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-3">
            {full ? (
              <button
                type="button"
                className="re-button"
                onClick={() => {
                  setPlaced({});
                  setLine('start');
                }}
              >
                Tout vider
              </button>
            ) : (
              <>
                {held && (
                  <button type="button" className="re-button" onClick={turn}>
                    Tourner (R)
                  </button>
                )}
                <button
                  type="button"
                  className="re-button"
                  onClick={() => {
                    setHeld(null);
                    setPlaced(solve());
                    setLine('help');
                  }}
                >
                  Demander au bagagiste
                </button>
              </>
            )}
          </div>
          <p className="mt-5 text-white/65">
            Glisse les pièces à la souris et appuie sur R pour les tourner. Au clavier : Entrée pour
            prendre, les flèches pour déplacer, Entrée pour poser.
          </p>
        </div>
      </div>
      {held && dragging && (
        <span
          className="pointer-events-none fixed z-50 -translate-x-1/2 -translate-y-1/2"
          style={{
            left: dragging.x,
            top: dragging.y,
            width: `${footprint(held.id, held.turned).w * 58}px`,
            height: `${footprint(held.id, held.turned).h * 58}px`,
          }}
        >
          <Art id={held.id} turned={held.turned} />
        </span>
      )}
    </div>
  );
}

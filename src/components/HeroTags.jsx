import TermTip from './TermTip.jsx';
import PriceRoll from './PriceRoll.jsx';

// Rangée de badges sous le titre d'un hero composant : l'acronyme (GPU/CPU/RAM)
// avec son tooltip d'explication, et le prix animé « machine à sous ».
export default function HeroTags({ acronym, term, price }) {
  return (
    <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
      <span className="rounded-full border border-pink-500/40 bg-pink-500/10 px-3 py-1 text-sm font-bold text-pink-200">
        <TermTip term={term}>{acronym}</TermTip>
      </span>
      {price && <PriceRoll value={price} />}
    </div>
  );
}

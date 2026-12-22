import TermTip from './TermTip.jsx';
import PriceRoll from './PriceRoll.jsx';

// Sous le titre d'une pièce : son sigle expliqué au survol, et son prix.
export default function HeroTags({ acronym, term, price }) {
  return (
    <div className="mt-5 flex flex-wrap items-center gap-3">
      <span className="font-tech bg-accent px-2.5 py-1 text-sm font-bold text-ink">
        {term ? <TermTip term={term}>{acronym}</TermTip> : acronym}
      </span>
      {price && <PriceRoll value={price} />}
    </div>
  );
}

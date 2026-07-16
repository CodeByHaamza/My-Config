// Petite note personnelle « pourquoi cette pièce ? » en bas des specs — c'est
// elle qui différencie le portfolio d'une fiche produit. Texte dans les data.
export default function WhyThisPart({ children }) {
  return (
    <div className="mt-6 rounded-xl border border-amber-400/20 bg-amber-400/5 p-4 sm:p-5">
      <p className="text-xs font-bold tracking-[0.2em] text-amber-300 uppercase">
        Pourquoi cette pièce ?
      </p>
      <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--theme-text-muted)' }}>
        {children}
      </p>
    </div>
  );
}

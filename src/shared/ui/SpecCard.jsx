import TermTip from '@/shared/ui/TermTip.jsx';

// Une caractéristique : un filet qui s'allume au survol, la valeur en grand.
export default function SpecCard({ label, value, detail, tip }) {
  return (
    <div className="group relative h-full border-t border-line pt-4 pb-6">
      <span
        aria-hidden="true"
        className="absolute -top-px left-0 h-0.5 w-10 bg-accent transition-[width] duration-500 ease-out group-hover:w-full"
      />
      <p className="text-sm text-accent-soft">
        {tip ? <TermTip term={tip}>{label}</TermTip> : label}
      </p>
      <p className="font-display mt-2 text-2xl leading-tight text-balance text-white">{value}</p>
      {detail && <p className="mt-2 max-w-[36ch] leading-relaxed text-muted">{detail}</p>}
    </div>
  );
}

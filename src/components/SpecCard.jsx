import GlowCard from './GlowCard.jsx';
import TermTip from './TermTip.jsx';

export default function SpecCard({ label, value, detail, tip }) {
  return (
    <GlowCard className="bg-white/[0.03]" contentClassName="p-5">
      <p className="text-xs font-bold tracking-[0.2em] text-pink-400 uppercase">
        {tip ? <TermTip term={tip}>{label}</TermTip> : label}
      </p>
      <p className="mt-2 text-2xl font-bold text-white">{value}</p>
      {detail && (
        <p className="mt-1.5 text-sm leading-relaxed" style={{ color: 'var(--theme-text-muted)' }}>
          {detail}
        </p>
      )}
    </GlowCard>
  );
}

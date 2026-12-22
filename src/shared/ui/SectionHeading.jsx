export default function SectionHeading({ id, title, children }) {
  return (
    <header>
      <h2 id={id} className="font-display text-[clamp(1.4rem,6.4vw,3rem)] text-white uppercase">
        {title}
      </h2>
      {children && <div className="mt-4 max-w-2xl leading-relaxed text-muted">{children}</div>}
    </header>
  );
}

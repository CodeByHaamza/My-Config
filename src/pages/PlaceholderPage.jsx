export default function PlaceholderPage({ title, subtitle }) {
  return (
    <section className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-2xl font-bold" style={{ color: 'var(--theme-accent)' }}>
        {title}
      </h1>
      <p className="mt-2 text-sm" style={{ color: 'var(--theme-text-muted)' }}>
        {subtitle}
      </p>
    </section>
  );
}

import BuildExplorer from '@/features/hardware/components/BuildExplorer.jsx';

export default function ComponentsHubPage() {
  return (
    <BuildExplorer className="min-h-screen pt-16 lg:h-screen lg:min-h-[47rem] lg:pt-0">
      <h1 className="font-display text-5xl text-white uppercase sm:text-6xl">Sous la vitre</h1>
      <p className="mt-4 max-w-sm leading-relaxed text-muted">
        Huit pages, une par pièce. Vise directement dans la machine, ou pioche dans la liste.
      </p>
      <p className="mt-3 text-sm text-muted">
        <span className="font-tech font-bold text-white">6 117 €</span> tout compris, écrans et
        périphériques inclus.
      </p>
    </BuildExplorer>
  );
}

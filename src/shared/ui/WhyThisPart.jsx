import { asset } from '@/shared/lib/asset.js';
// Mon avis, avec mes mots : c'est ce qui sépare ce site d'une fiche produit.
export default function WhyThisPart({ children }) {
  return (
    <figure className="mt-16 grid gap-6 sm:grid-cols-[auto_1fr] sm:gap-10">
      <img
        src={asset('/assets/images/avatar.webp')}
        alt=""
        width="96"
        height="96"
        loading="lazy"
        className="h-20 w-20 rounded-full ring-2 ring-accent ring-offset-4 ring-offset-ink sm:h-24 sm:w-24"
      />
      <div>
        <blockquote className="max-w-3xl text-xl leading-relaxed text-pretty text-white sm:text-2xl sm:leading-relaxed">
          {children}
        </blockquote>
        <figcaption className="mt-4 text-muted">Hamza, pourquoi ce choix</figcaption>
      </div>
    </figure>
  );
}

import { MEDIA } from '@/shared/gameMedia.js';

// Logo officiel recadré sur sa zone utile : le fichier d'origine a de larges
// marges transparentes, on les masque sans modifier l'image.
export default function GameLogo({ id, alt, className = '' }) {
  const { src, size, box } = MEDIA[id].logo;
  const [w] = size;
  const [x0, y0, x1, y1] = box;
  const bw = x1 - x0;
  const bh = y1 - y0;
  return (
    <span
      className={`relative block overflow-hidden ${className}`}
      style={{ aspectRatio: `${bw} / ${bh}` }}
    >
      <img
        src={src}
        alt={alt}
        className="absolute max-w-none"
        style={{
          width: `${(w / bw) * 100}%`,
          left: `${(-x0 / bw) * 100}%`,
          top: `${(-y0 / bh) * 100}%`,
        }}
      />
    </span>
  );
}

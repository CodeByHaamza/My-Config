import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-start justify-center px-6 sm:px-16">
      <p className="font-display text-[clamp(6rem,26vw,22rem)] text-accent">404</p>
      <h1 className="mt-4 text-2xl font-bold text-white">Ce slot est vide.</h1>
      <p className="mt-2 max-w-md text-muted">Aucune pièce n’est branchée à cette adresse.</p>
      <Link to="/" className="mt-8 bg-accent px-6 py-3 font-bold text-ink">
        Retour à la machine
      </Link>
    </div>
  );
}

import { Component } from 'react';

// Filet de sécurité : une page qui plante (ou un morceau de site qui a changé
// après une mise en ligne) ne doit pas laisser un écran noir.
export default class ErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 text-center">
        <h1 className="font-display text-4xl text-white uppercase">Cette page a planté</h1>
        <p className="max-w-md text-muted">
          Le reste du site va bien. Recharge la page pour récupérer la dernière version.
        </p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="cursor-pointer bg-accent px-6 py-3 font-bold text-ink"
        >
          Recharger
        </button>
      </div>
    );
  }
}

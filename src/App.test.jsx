import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';

function renderApp() {
  return render(
    <BrowserRouter>
      <App />
    </BrowserRouter>,
  );
}

describe('App', () => {
  it('affiche la navbar avec les 5 univers', () => {
    renderApp();
    expect(screen.getByRole('link', { name: 'Accueil' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Composants' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Périphériques' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Jeux' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Logiciels' })).toBeInTheDocument();
  });

  it('affiche le titre "My Config" sur la home', () => {
    renderApp();
    expect(screen.getByRole('heading', { name: 'My Config' })).toBeInTheDocument();
  });
});

import { describe, it, expect, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import CpuPage from '@/features/hardware/pages/CpuPage.jsx';

// La scène three.js ne peut pas tourner sous jsdom (pas de WebGL) : on la
// remplace par un placeholder, le lazy-loading reste exercé.
vi.mock('@/features/hardware/scenes/CpuStage.jsx', () => ({
  default: () => <div data-testid="cpu-model-3d" />,
}));

function renderPage() {
  return render(
    <MemoryRouter>
      <CpuPage />
    </MemoryRouter>,
  );
}

describe('CpuPage', () => {
  it('affiche le hero avec le nom du CPU et sa punchline vulgarisée', () => {
    renderPage();
    expect(screen.getByRole('heading', { name: 'Ryzen 9 9950X3D' })).toBeInTheDocument();
    expect(screen.getByText(/le cerveau du PC/i)).toBeInTheDocument();
  });

  it('charge la scène 3D en lazy sur desktop', async () => {
    renderPage();
    expect(await screen.findByTestId('cpu-model-3d')).toBeInTheDocument();
  });

  it('affiche les 16 cœurs et bascule de scénario de charge', async () => {
    const user = userEvent.setup();
    renderPage();
    const coresSection = screen.getByRole('region', { name: 'Les 16 cœurs en direct' });

    // 16 cœurs numérotés C1..C16
    expect(within(coresSection).getByText('C1')).toBeInTheDocument();
    expect(within(coresSection).getByText('C16')).toBeInTheDocument();

    // Changement de scénario
    await user.click(within(coresSection).getByRole('button', { name: 'Rendu 3D' }));
    expect(within(coresSection).getByText(/les 16 cœurs foncent/i)).toBeInTheDocument();
  });

  it('lance la course de rendu 16 vs 1 cœur', async () => {
    const user = userEvent.setup();
    renderPage();
    const raceSection = screen.getByRole('region', { name: '16 cœurs vs 1 cœur' });
    expect(within(raceSection).getByText('16 cœurs')).toBeInTheDocument();
    expect(within(raceSection).getByText('1 seul cœur')).toBeInTheDocument();
    // Sous jsdom, prefers-reduced-motion est faux mais le bouton doit exister
    expect(
      within(raceSection).getByRole('button', { name: /Lancer le rendu/ }),
    ).toBeInTheDocument();
    await user.click(within(raceSection).getByRole('button', { name: /Lancer le rendu/ }));
  });

  it('compare le CPU aux autres et bascule de test', async () => {
    const user = userEvent.setup();
    renderPage();
    const benchSection = screen.getByRole('region', { name: 'Face aux autres' });
    // Le CPU du build apparaît dans le comparatif
    expect(within(benchSection).getAllByText(/Ryzen 9 9950X3D/).length).toBeGreaterThan(0);
    await user.click(within(benchSection).getByRole('button', { name: 'Création (multi-cœur)' }));
    expect(within(benchSection).getByText(/les 16 cœurs prennent le large/i)).toBeInTheDocument();
  });

  it('vulgarise les termes techniques avec des tooltips', () => {
    renderPage();
    const tooltips = screen.getAllByRole('tooltip');
    expect(tooltips.length).toBeGreaterThanOrEqual(3);
    expect(screen.getAllByText(/mini-cerveau/i).length).toBeGreaterThan(0);
  });
});

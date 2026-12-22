import { describe, it, expect, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import MoboPage from '@/features/hardware/pages/MoboPage.jsx';

vi.mock('@/features/hardware/scenes/MoboStage.jsx', () => ({
  default: () => <div data-testid="mobo-model-3d" />,
}));

function renderPage() {
  return render(
    <MemoryRouter>
      <MoboPage />
    </MemoryRouter>,
  );
}

describe('MoboPage', () => {
  it('affiche le hero avec le nom et la punchline', () => {
    renderPage();
    expect(screen.getByRole('heading', { name: 'B850 AORUS ELITE' })).toBeInTheDocument();
    expect(screen.getByText(/système nerveux du PC/i)).toBeInTheDocument();
  });

  it('assemble le PC puis fait communiquer les composants', async () => {
    const user = userEvent.setup();
    renderPage();
    const section = screen.getByRole('region', { name: 'Tout se branche sur elle' });

    // Départ : carte nue, bouton d'assemblage
    expect(within(section).getByText('Carte mère nue')).toBeInTheDocument();
    await user.click(within(section).getByRole('button', { name: 'Assembler le PC' }));
    // « Assemblage… » apparaît deux fois (étiquette d'état + bouton désactivé)
    expect(within(section).getAllByText(/Assemblage/).length).toBeGreaterThan(0);

    // Fin d'assemblage → phase communication (via le timer)
    await screen.findByText(/Tout le monde communique/, undefined, { timeout: 6000 });
    expect(within(section).getByRole('button', { name: 'Tout démonter' })).toBeInTheDocument();
  }, 10000);

  it('affiche les specs avec tooltips', () => {
    renderPage();
    expect(screen.getByText('AMD B850')).toBeInTheDocument();
    expect(screen.getAllByText(/chef de gare/).length).toBeGreaterThan(0);
  });
});

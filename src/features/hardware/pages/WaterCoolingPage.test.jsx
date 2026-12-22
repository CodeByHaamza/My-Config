import { describe, it, expect, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import WaterCoolingPage from '@/features/hardware/pages/WaterCoolingPage.jsx';

vi.mock('@/features/hardware/scenes/CoolingStage.jsx', () => ({
  default: () => <div data-testid="wc-model-3d" />,
}));

function renderPage() {
  return render(
    <MemoryRouter>
      <WaterCoolingPage />
    </MemoryRouter>,
  );
}

describe('WaterCoolingPage', () => {
  it('affiche le hero avec le nom et la punchline', () => {
    renderPage();
    expect(screen.getByRole('heading', { name: 'ROG Ryuo IV SLC' })).toBeInTheDocument();
    expect(screen.getByText(/climatiseur du processeur/i)).toBeInTheDocument();
  });

  it('charge la scène 3D en lazy sur desktop', async () => {
    renderPage();
    expect(await screen.findByTestId('wc-model-3d')).toBeInTheDocument();
  });

  it('affiche les sections circuit et specs', () => {
    renderPage();
    expect(screen.getByRole('heading', { name: 'Le circuit, en direct' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Caractéristiques' })).toBeInTheDocument();
    expect(screen.getByText('AMOLED 6,67"')).toBeInTheDocument();
  });

  it('change de charge et met à jour la comparaison thermique', async () => {
    const user = userEvent.setup();
    renderPage();
    const loopSection = screen.getByRole('region', { name: 'Le circuit, en direct' });
    await user.click(within(loopSection).getByRole('button', { name: 'Charge max' }));
    // Le comparateur affiche « (throttling !) » quand le CPU atteindrait 95 °C.
    expect(within(loopSection).getByText(/throttling !/)).toBeInTheDocument();
  });

  it('vulgarise les termes techniques avec des tooltips', () => {
    renderPage();
    expect(screen.getAllByText(/All-In-One/).length).toBeGreaterThan(0);
  });
});

import { describe, it, expect, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import PsuPage from '@/features/hardware/pages/PsuPage.jsx';

vi.mock('@/features/hardware/scenes/PsuStage.jsx', () => ({
  default: () => <div data-testid="psu-model-3d" />,
}));

function renderPage() {
  return render(
    <MemoryRouter>
      <PsuPage />
    </MemoryRouter>,
  );
}

describe('PsuPage', () => {
  it('affiche le hero avec le nom et la punchline', () => {
    renderPage();
    expect(screen.getByRole('heading', { name: 'ROG STRIX 1000P' })).toBeInTheDocument();
    expect(screen.getByText(/envoie le courant à tout le reste/i)).toBeInTheDocument();
  });

  it('recalcule la puissance tirée selon le scénario de charge', async () => {
    const user = userEvent.setup();
    renderPage();
    const section = screen.getByRole('region', { name: 'D’où vient le courant ?' });

    const meterGaming = within(section).getByRole('meter');
    const gamingWatts = Number(meterGaming.getAttribute('aria-valuenow'));

    // Passer en « Bureau » doit faire chuter la puissance tirée.
    await user.click(within(section).getByRole('button', { name: 'Bureau' }));
    const idleWatts = Number(within(section).getByRole('meter').getAttribute('aria-valuenow'));
    expect(idleWatts).toBeLessThan(gamingWatts);

    // Passer en « Charge max » doit la faire remonter au-dessus du gaming.
    await user.click(within(section).getByRole('button', { name: 'Charge max' }));
    const fullWatts = Number(within(section).getByRole('meter').getAttribute('aria-valuenow'));
    expect(fullWatts).toBeGreaterThan(idleWatts);
  });

  it('affiche les specs avec tooltips', () => {
    renderPage();
    const section = screen.getByRole('region', { name: 'Caractéristiques' });
    // « 80+ Platinum » apparaît en valeur ET dans le label du tooltip associé.
    expect(within(section).getAllByText('80+ Platinum').length).toBeGreaterThan(0);
    expect(within(section).getByText('100 % modulaire')).toBeInTheDocument();
    expect(within(section).getAllByText(/12V-2×6/).length).toBeGreaterThan(0);
  });
});

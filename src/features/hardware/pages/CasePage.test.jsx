import { describe, it, expect, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import CasePage from '@/features/hardware/pages/CasePage.jsx';

vi.mock('@/features/hardware/scenes/CaseStage.jsx', () => ({
  default: () => <div data-testid="case-model-3d" />,
}));

function renderPage() {
  return render(
    <MemoryRouter>
      <CasePage />
    </MemoryRouter>,
  );
}

describe('CasePage', () => {
  it('affiche le hero avec le nom et la punchline', () => {
    renderPage();
    expect(screen.getByRole('heading', { name: 'SHADOW BASE 800 FX' })).toBeInTheDocument();
    expect(screen.getByText(/la maison de tous les composants/i)).toBeInTheDocument();
  });

  it('rend la vitrine avec des composants cliquables vers leurs pages', () => {
    renderPage();
    const section = screen.getByRole('region', { name: 'Tout le build, derrière le verre' });
    const gpuLink = within(section).getByRole('link', { name: /Carte graphique/ });
    expect(gpuLink).toHaveAttribute('href', '/composants/gpu');
    expect(within(section).getByRole('link', { name: /Alimentation/ })).toHaveAttribute(
      'href',
      '/composants/alimentation',
    );
  });

  it('change bruit et températures selon le mode de ventilation', async () => {
    const user = userEvent.setup();
    renderPage();
    const section = screen.getByRole('region', { name: 'Comment l’air circule' });

    // Le relevé exact « 15 dB » (les repères du sonomètre disent « 15 dB · … »).
    await user.click(within(section).getByRole('button', { name: 'Silencieux' }));
    expect(within(section).getByText('15 dB')).toBeInTheDocument();
    expect(within(section).getByText('600 tr/min')).toBeInTheDocument();

    await user.click(within(section).getByRole('button', { name: 'Performance' }));
    expect(within(section).getByText('34 dB')).toBeInTheDocument();
    expect(within(section).getByText('1600 tr/min')).toBeInTheDocument();
  });

  it('affiche les specs avec tooltips', () => {
    renderPage();
    const section = screen.getByRole('region', { name: 'Caractéristiques' });
    expect(within(section).getByText('Grand Tour')).toBeInTheDocument();
    expect(within(section).getAllByText('E-ATX').length).toBeGreaterThan(0);
  });
});

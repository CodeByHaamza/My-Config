import { describe, it, expect, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import RamPage from '@/features/hardware/pages/RamPage.jsx';

// La scène three.js ne peut pas tourner sous jsdom : on la remplace par un
// placeholder (le customiseur et le hero l'importent en lazy).
vi.mock('@/features/hardware/components/RamSticks3D.jsx', () => ({
  default: () => <div data-testid="ram-sticks-3d" />,
}));

function renderPage() {
  return render(
    <MemoryRouter>
      <RamPage />
    </MemoryRouter>,
  );
}

describe('RamPage', () => {
  it('affiche le hero avec le nom de la RAM et sa punchline', () => {
    renderPage();
    expect(screen.getByRole('heading', { name: 'Trident Z5 Neo RGB' })).toBeInTheDocument();
    expect(screen.getByText(/mémoire à court terme/i)).toBeInTheDocument();
  });

  it('affiche les 3 sections (RGB, capacité, specs)', () => {
    renderPage();
    expect(screen.getByRole('heading', { name: 'Personnalise le RGB' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Que tient-on dans 32 Go ?' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Caractéristiques' })).toBeInTheDocument();
  });

  it('permet de changer d’effet RGB', async () => {
    const user = userEvent.setup();
    renderPage();
    const rgbSection = screen.getByRole('region', { name: 'Personnalise le RGB' });
    const staticBtn = within(rgbSection).getByRole('button', { name: 'Statique' });
    await user.click(staticBtn);
    expect(staticBtn).toHaveAttribute('aria-pressed', 'true');
  });

  it('remplit la jauge mémoire quand on active des applis', async () => {
    const user = userEvent.setup();
    renderPage();
    const fillSection = screen.getByRole('region', { name: 'Que tient-on dans 32 Go ?' });
    // Départ : seul Windows est actif → il reste de la marge
    expect(within(fillSection).getByText(/Il reste/)).toBeInTheDocument();
    // On sature en activant les gros postes
    await user.click(within(fillSection).getByRole('button', { name: /Cyberpunk 2077/ }));
    await user.click(within(fillSection).getByRole('button', { name: /Scène Blender/ }));
    await user.click(within(fillSection).getByRole('button', { name: /20 onglets Chrome/ }));
    await user.click(within(fillSection).getByRole('button', { name: /Photoshop/ }));
    await user.click(within(fillSection).getByRole('button', { name: /OBS/ }));
    expect(within(fillSection).getByText(/Saturé/)).toBeInTheDocument();
  });

  it('vulgarise les termes techniques avec des tooltips', () => {
    renderPage();
    const tooltips = screen.getAllByRole('tooltip');
    expect(tooltips.length).toBeGreaterThanOrEqual(3);
    expect(screen.getAllByText(/Double Data Rate/).length).toBeGreaterThan(0);
  });
});

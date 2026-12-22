import { describe, it, expect, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import GpuPage from '@/features/hardware/pages/GpuPage.jsx';

// La scène three.js ne peut pas tourner sous jsdom (pas de WebGL) : on la
// remplace par un placeholder, le lazy-loading reste exercé.
vi.mock('@/features/hardware/scenes/GpuStage.jsx', () => ({
  default: () => <div data-testid="gpu-model-3d" />,
}));

function renderPage() {
  return render(
    <MemoryRouter>
      <GpuPage />
    </MemoryRouter>,
  );
}

describe('GpuPage', () => {
  it('affiche le hero avec le nom de la carte et sa punchline vulgarisée', () => {
    renderPage();
    expect(screen.getByRole('heading', { name: 'GeForce RTX 5080' })).toBeInTheDocument();
    expect(screen.getByText('Gigabyte GAMING OC')).toBeInTheDocument();
    expect(screen.getByText(/l'artiste du PC/i)).toBeInTheDocument();
  });

  it('charge la scène 3D en lazy sur desktop', async () => {
    renderPage();
    expect(await screen.findByTestId('gpu-model-3d')).toBeInTheDocument();
  });

  it('affiche les sections specs, RTX et FPS', () => {
    renderPage();
    expect(screen.getByRole('heading', { name: 'Caractéristiques' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Ray tracing : RTX ON / OFF' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'FPS en jeu' })).toBeInTheDocument();
    expect(screen.getByText('16 Go GDDR7')).toBeInTheDocument();
  });

  it('compare les captures officielles RTX ON/OFF du jeu choisi', async () => {
    const user = userEvent.setup();
    renderPage();
    const rtxSection = screen.getByRole('region', { name: 'Ray tracing : RTX ON / OFF' });

    // Le comparateur s'ouvre sur Cyberpunk avec les vraies captures NVIDIA
    expect(
      within(rtxSection).getByAltText(/Cyberpunk 2077 avec ray tracing activé/),
    ).toBeInTheDocument();
    expect(within(rtxSection).getByRole('slider')).toBeInTheDocument();

    // Changement de jeu via le menu déroulant à jaquettes
    await user.click(within(rtxSection).getByRole('button', { name: /Cyberpunk 2077/ }));
    await user.click(within(rtxSection).getByRole('option', { name: /Minecraft with RTX/ }));
    expect(
      within(rtxSection).getByAltText(/Minecraft with RTX avec ray tracing activé/),
    ).toBeInTheDocument();
  });

  it('change de jeu dans le graphique FPS via le menu à jaquettes', async () => {
    const user = userEvent.setup();
    renderPage();
    const fpsSection = screen.getByRole('region', { name: 'FPS en jeu' });
    await user.click(within(fpsSection).getByRole('button', { name: /Choisir un jeu/i }));
    await user.click(within(fpsSection).getByRole('option', { name: /Red Dead Redemption 2/ }));
    expect(within(fpsSection).getByText(/préréglage Ultra/)).toBeInTheDocument();
  });

  it('propose des vidéos de comparaison FPS par jeu', async () => {
    const user = userEvent.setup();
    renderPage();
    const fpsSection = screen.getByRole('region', { name: 'FPS en jeu' });
    expect(within(fpsSection).getByTitle(/Comparatif FPS, Cyberpunk 2077/)).toBeInTheDocument();

    await user.click(within(fpsSection).getByRole('button', { name: /Choisir la vidéo/i }));
    await user.click(within(fpsSection).getByRole('option', { name: /RTX 5080 vs RTX 5090/ }));
    expect(
      within(fpsSection).getByTitle(/Comparatif FPS, RTX 5080 vs RTX 5090/),
    ).toBeInTheDocument();
  });

  it('vulgarise les termes techniques avec des tooltips', () => {
    renderPage();
    const tooltips = screen.getAllByRole('tooltip');
    expect(tooltips.length).toBeGreaterThanOrEqual(4);
    expect(screen.getAllByText(/Deep Learning Super Sampling/).length).toBeGreaterThan(0);
  });
});

import { describe, it, expect, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import StoragePage from './StoragePage.jsx';

vi.mock('../../components/StorageModel3D.jsx', () => ({
  default: ({ device }) => <div data-testid="storage-model-3d" data-device={device.id} />,
}));

function renderPage() {
  return render(
    <MemoryRouter>
      <StoragePage />
    </MemoryRouter>,
  );
}

describe('StoragePage', () => {
  it('affiche le hero avec le duo SSD + HDD et sa punchline', () => {
    renderPage();
    expect(screen.getByRole('heading', { name: 'SSD + HDD' })).toBeInTheDocument();
    expect(screen.getByText(/mémoire à long terme/i)).toBeInTheDocument();
  });

  it('bascule le modèle 3D entre SSD et disque dur', async () => {
    const user = userEvent.setup();
    renderPage();
    expect(await screen.findByTestId('storage-model-3d')).toHaveAttribute('data-device', 'ssd');
    await user.click(screen.getByRole('button', { name: 'Disque dur' }));
    expect(screen.getByTestId('storage-model-3d')).toHaveAttribute('data-device', 'hdd');
  });

  it('lance la course de chargement', async () => {
    const user = userEvent.setup();
    renderPage();
    const raceSection = screen.getByRole('region', { name: 'La course de chargement' });
    // Les 3 concurrents sont listés (le libellé apparaît aussi dans l'intro → getAll)
    expect(within(raceSection).getAllByText('SSD NVMe').length).toBeGreaterThan(0);
    expect(within(raceSection).getByText('SSD SATA')).toBeInTheDocument();
    await user.click(within(raceSection).getByRole('button', { name: /Lancer le jeu/ }));
  });

  it('convertit les 12 To en films', async () => {
    const user = userEvent.setup();
    renderPage();
    const capSection = screen.getByRole('region', { name: 'Que faire de 12 To ?' });
    await user.click(within(capSection).getByRole('button', { name: 'Films 4K' }));
    expect(within(capSection).getByText(/films 4k dans nos 12 To/i)).toBeInTheDocument();
  });

  it('vulgarise SSD/HDD/NVMe avec des tooltips', () => {
    renderPage();
    expect(screen.getAllByText(/Solid State Drive/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/tourne-disque/).length).toBeGreaterThan(0);
  });
});

import { defineConfig, devices } from '@playwright/test';

const base = process.env.BASE_PATH ?? '/';
// Pas de carte graphique en CI : Chromium calcule la 3D sur le processeur.
const desktop = {
  ...devices['Desktop Chrome'],
  channel: process.env.CI ? undefined : 'msedge',
  launchOptions: {
    args: process.env.CI ? ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] : [],
  },
};

export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : 4,
  timeout: 60_000,
  reporter: process.env.CI ? [['github'], ['list']] : 'list',
  use: { baseURL: `http://localhost:4173${base}`, trace: 'retain-on-failure' },
  projects: [
    { name: 'bureau', use: desktop },
    {
      name: 'mobile',
      use: {
        ...desktop,
        viewport: { width: 390, height: 844 },
        isMobile: true,
        hasTouch: true,
        contextOptions: { reducedMotion: 'reduce' },
      },
    },
  ],
  webServer: {
    command: 'npm run preview -- --port 4173 --strictPort',
    url: `http://localhost:4173${base}`,
    reuseExistingServer: false,
  },
});

import { Suspense, lazy } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar.jsx';
import ScrollToTop from './components/ScrollToTop.jsx';
import GlitchTransition from './components/GlitchTransition.jsx';
import ThemedPage from './components/ThemedPage.jsx';
import HomePage from './pages/HomePage.jsx';
import PlaceholderPage from './pages/PlaceholderPage.jsx';
import ComponentsHubPage from './pages/components/ComponentsHubPage.jsx';
import ProfilePage from './pages/ProfilePage.jsx';

// Code splitting par route : les pages lourdes (Recharts, three.js) ne
// pénalisent pas le bundle initial des autres univers.
const GpuPage = lazy(() => import('./pages/components/GpuPage.jsx'));
const CpuPage = lazy(() => import('./pages/components/CpuPage.jsx'));
const RamPage = lazy(() => import('./pages/components/RamPage.jsx'));
const WaterCoolingPage = lazy(() => import('./pages/components/WaterCoolingPage.jsx'));
const StoragePage = lazy(() => import('./pages/components/StoragePage.jsx'));
const MoboPage = lazy(() => import('./pages/components/MoboPage.jsx'));
const PsuPage = lazy(() => import('./pages/components/PsuPage.jsx'));
const CasePage = lazy(() => import('./pages/components/CasePage.jsx'));

// AnimatePresence + Routes keyés sur le chemin : la page sortante joue sa
// transition de sortie avant que l'entrante joue la sienne (mode "wait").
function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <ThemedPage theme="premium">
              <HomePage />
            </ThemedPage>
          }
        />
        <Route
          path="/composants"
          element={
            <ThemedPage theme="rgb-gamer">
              <ComponentsHubPage />
            </ThemedPage>
          }
        />
        <Route
          path="/composants/gpu"
          element={
            <ThemedPage theme="rgb-gamer">
              <Suspense fallback={null}>
                <GpuPage />
              </Suspense>
            </ThemedPage>
          }
        />
        <Route
          path="/composants/cpu"
          element={
            <ThemedPage theme="rgb-gamer">
              <Suspense fallback={null}>
                <CpuPage />
              </Suspense>
            </ThemedPage>
          }
        />
        <Route
          path="/composants/ram"
          element={
            <ThemedPage theme="rgb-gamer">
              <Suspense fallback={null}>
                <RamPage />
              </Suspense>
            </ThemedPage>
          }
        />
        <Route
          path="/composants/watercooling"
          element={
            <ThemedPage theme="rgb-gamer">
              <Suspense fallback={null}>
                <WaterCoolingPage />
              </Suspense>
            </ThemedPage>
          }
        />
        <Route
          path="/composants/stockage"
          element={
            <ThemedPage theme="rgb-gamer">
              <Suspense fallback={null}>
                <StoragePage />
              </Suspense>
            </ThemedPage>
          }
        />
        <Route
          path="/composants/carte-mere"
          element={
            <ThemedPage theme="rgb-gamer">
              <Suspense fallback={null}>
                <MoboPage />
              </Suspense>
            </ThemedPage>
          }
        />
        <Route
          path="/composants/alimentation"
          element={
            <ThemedPage theme="rgb-gamer">
              <Suspense fallback={null}>
                <PsuPage />
              </Suspense>
            </ThemedPage>
          }
        />
        <Route
          path="/composants/boitier"
          element={
            <ThemedPage theme="rgb-gamer">
              <Suspense fallback={null}>
                <CasePage />
              </Suspense>
            </ThemedPage>
          }
        />
        <Route
          path="/peripheriques"
          element={
            <ThemedPage theme="peripherals">
              <PlaceholderPage
                title="🖱️ Périphériques"
                subtitle="Écran, clavier, souris, manette, tapis — thème Premium + accents RGB."
              />
            </ThemedPage>
          }
        />
        <Route
          path="/jeux"
          element={
            <ThemedPage theme="premium">
              <PlaceholderPage
                title="🎮 Jeux"
                subtitle="Cyberpunk 2077, Red Dead 2, RE Village — une ambiance propre à chaque jeu (pas un thème partagé, à coder en v3)."
              />
            </ThemedPage>
          }
        />
        <Route
          path="/profil"
          element={
            <ThemedPage theme="premium">
              <ProfilePage />
            </ThemedPage>
          }
        />
        <Route
          path="/logiciels"
          element={
            <ThemedPage theme="blueprint">
              <PlaceholderPage
                title="💿 Logiciels"
                subtitle="Windows 11, VS Code, Unity, Blender..."
              />
            </ThemedPage>
          }
        />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <GlitchTransition />
      <Navbar />
      <AnimatedRoutes />
    </>
  );
}

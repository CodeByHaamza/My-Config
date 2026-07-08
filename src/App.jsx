import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import ThemedPage from './components/ThemedPage.jsx';
import HomePage from './pages/HomePage.jsx';
import PlaceholderPage from './pages/PlaceholderPage.jsx';

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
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
              <PlaceholderPage
                title="⚙️ Composants internes"
                subtitle="CPU, GPU, RAM, watercooling, stockage, carte mère, alim, boîtier — thème RGB Gamer."
              />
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
    </>
  );
}

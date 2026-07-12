import UniverseTransition from './UniverseTransition.jsx';

// Chaque thème d'univers a sa signature de transition (voir UniverseTransition).
const THEME_TO_TRANSITION = {
  premium: 'premium',
  peripherals: 'premium',
  'rgb-gamer': 'rgb',
  blueprint: 'blueprint',
  game: 'game',
};

export default function ThemedPage({ theme, children }) {
  return (
    <div
      className={`theme-${theme} min-h-[calc(100vh-53px)]`}
      style={{ background: 'var(--theme-bg-gradient)', color: 'var(--theme-text)' }}
    >
      <UniverseTransition type={THEME_TO_TRANSITION[theme] ?? 'premium'}>
        {children}
      </UniverseTransition>
    </div>
  );
}

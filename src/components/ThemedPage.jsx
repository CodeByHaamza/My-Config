export default function ThemedPage({ theme, children }) {
  return (
    <div
      className={`theme-${theme} min-h-[calc(100vh-53px)]`}
      style={{ background: 'var(--theme-bg-gradient)', color: 'var(--theme-text)' }}
    >
      {children}
    </div>
  );
}

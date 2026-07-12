// Texte « glitch » (reproduction de react-glitch-effect/GlitchText, compatible
// React 19) : deux copies colorées (color1/color2) découpées et décalées via
// CSS (voir .glitch-text dans index.css) donnent la séparation RGB.
export default function GlitchText({
  children,
  color1 = '#ff0080',
  color2 = '#40e0d0',
  className = '',
  as: Tag = 'span',
}) {
  return (
    <Tag
      className={`glitch-text ${className}`}
      data-text={typeof children === 'string' ? children : undefined}
      style={{ '--g1': color1, '--g2': color2 }}
    >
      {children}
    </Tag>
  );
}

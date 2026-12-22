import { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import Studio from './Studio.jsx';

// Toile 3D commune. Elle s'arrête de calculer dès qu'elle sort de l'écran ou
// que l'onglet passe en arrière-plan.
export default function Stage({
  accent = '#ffffff',
  accent2 = '#ffffff',
  fov = 28,
  bloom,
  level,
  rims,
  background = '#050608',
  label,
  className = 'absolute inset-0',
  onReady,
  overlay,
  children,
}) {
  const box = useRef(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      rootMargin: '80px',
    });
    observer.observe(box.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={box} className={className} role="img" aria-label={label}>
      <Canvas
        dpr={[1, 1.75]}
        frameloop={visible ? 'always' : 'never'}
        camera={{ fov, position: [0, 0, 12] }}
        gl={{ antialias: false, powerPreference: 'high-performance' }}
        onCreated={onReady}
      >
        <color attach="background" args={[background]} />
        <Suspense fallback={null}>
          {children}
          <Studio accent={accent} accent2={accent2} bloom={bloom} level={level} rims={rims} />
        </Suspense>
      </Canvas>
      {overlay}
    </div>
  );
}

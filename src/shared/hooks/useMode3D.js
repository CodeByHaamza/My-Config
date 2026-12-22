import { useIsMobile } from './useIsMobile.js';
import { usePrefersReducedMotion } from './usePrefersReducedMotion.js';
import { hasWebGL } from '@/shared/three/webgl.js';

// « 3d » : scène complète. « poster » : images pré-calculées (mobile, ou pas de
// WebGL). `still` : la personne a demandé moins d'animations.
export function useMode3D() {
  const mobile = useIsMobile();
  const still = usePrefersReducedMotion();
  return { mode: mobile || !hasWebGL() ? 'poster' : '3d', still };
}

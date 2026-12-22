import { memo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import { Bloom, EffectComposer, ToneMapping, Vignette } from '@react-three/postprocessing';
import { ToneMappingMode } from 'postprocessing';

// Le studio photo commun : grandes boîtes à lumière neutres, liserés à la
// couleur de la page, puis halo et étalonnage. Tout est généré sur place, sans
// fichier HDR ni CDN.
// La bibliothèque de post-traitement partage une variable de taille entre toutes
// les toiles de la page : avec deux scènes, l'une prenait la taille de l'autre.
// On rétablit donc la bonne taille avant chaque rendu.
function KeepSize() {
  useFrame(({ gl, size }) => {
    const { width, height } = gl.domElement;
    const ratio = gl.getPixelRatio();
    if (Math.floor(size.width * ratio) !== width || Math.floor(size.height * ratio) !== height) {
      gl.setSize(size.width, size.height);
    }
  });
  return null;
}

function Studio({ accent, accent2, bloom = 0.9, level = 1, rims = 1 }) {
  return (
    <>
      <KeepSize />
      <Environment resolution={256} frames={1}>
        <color attach="background" args={['#020203']} />
        <Lightformer
          form="rect"
          intensity={2.4 * level}
          position={[0, 6, 1]}
          rotation-x={Math.PI / 2}
          scale={[10, 5, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.7 * level}
          position={[-5, 2, 4]}
          rotation-y={Math.PI * 0.7}
          scale={[3.5, 6, 1]}
        />
        <Lightformer
          form="rect"
          intensity={0.9 * level}
          position={[4, 0.5, 6]}
          rotation-y={-Math.PI * 0.8}
          scale={[4, 2, 1]}
        />
        <Lightformer
          form="rect"
          color={accent}
          intensity={5 * level}
          position={[7, 1.5, -2.5]}
          rotation-y={-Math.PI / 2.4}
          scale={[2.2, 7, 1]}
        />
        <Lightformer
          form="rect"
          color={accent2}
          intensity={4 * level}
          position={[-7, 0, -3]}
          rotation-y={Math.PI / 2.4}
          scale={[1.6, 7, 1]}
        />
        <Lightformer
          form="rect"
          intensity={0.35 * level}
          position={[0, -5, 2]}
          rotation-x={-Math.PI / 2}
          scale={[10, 6, 1]}
        />
      </Environment>
      <directionalLight position={[-3, 6, 7]} intensity={1.6 * level} />
      <pointLight position={[7, 3, -5]} color={accent} intensity={160 * level * rims} />
      <pointLight position={[-7, 1, -5]} color={accent2} intensity={120 * level * rims} />
      <EffectComposer multisampling={4}>
        <Bloom
          mipmapBlur
          intensity={bloom}
          luminanceThreshold={1}
          luminanceSmoothing={0.2}
          radius={0.72}
        />
        <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
        <Vignette offset={0.25} darkness={0.55} />
      </EffectComposer>
    </>
  );
}

export default memo(Studio);

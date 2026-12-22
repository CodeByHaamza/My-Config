import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import HeroStage from '@/shared/three/HeroStage.jsx';
import ExplodedModel from '@/shared/three/ExplodedModel.jsx';
import { plateau, ramp } from '@/shared/three/math.js';
import { GAMES } from '@/shared/siteMap.js';

const SHOTS = [
  { at: 0, az: -30, el: 8, zoom: 0.8, shift: 0.17, lift: 0.03 },
  { at: 0.12, az: -26, el: 8, zoom: 0.9 },
  { at: 0.36, az: -58, el: 12, zoom: 0.95 },
  { at: 0.56, az: 0, el: 4, zoom: 0.62, x: 3.1 },
  { at: 0.72, az: 10, el: 6, zoom: 0.66, x: 3.1 },
  { at: 0.88, az: -2, el: 1, zoom: 0.84, x: 3.1, y: 0.4 },
  { at: 1, az: 2, el: 0, zoom: 0.94, x: 3.1, y: 0.5 },
];

const vertex = /* glsl */ `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`;
const fragment = /* glsl */ `
  uniform sampler2D uA, uB; uniform float uMix, uSide, uSpan, uTime; varying vec2 vUv;
  // Chaque dalle montre la moitié d'une même image panoramique.
  vec3 pick(sampler2D m) {
    float w = mix(.574, .5, uSpan);
    float x = mix(.42, uSide * .5, uSpan) + vUv.x * mix(w, .5, uSpan);
    float zoom = mix(1., 1.742, uSpan);
    return texture2D(m, vec2(x, .5 + (vUv.y - .5) / 1.)).rgb;
  }
  void main() {
    float cut = smoothstep(uMix - .02, uMix + .02, vUv.x * .5 + uSide * .5);
    vec3 c = mix(pick(uB), pick(uA), uMix <= 0. ? 1. : cut);
    gl_FragColor = vec4(c * 1.25, 1.);
  }`;

function Screen({ model, side, progress, textures }) {
  const mesh = useRef(null);
  const uniforms = useMemo(
    () => ({
      uA: { value: textures[0] },
      uB: { value: textures[1] },
      uMix: { value: 0 },
      uSide: { value: side },
      uSpan: { value: 0 },
      uTime: { value: 0 },
    }),
    [textures, side],
  );

  useEffect(() => {
    const node = model?.nodes.ecran;
    if (!node || !mesh.current) return undefined;
    const plane = mesh.current;
    node.obj.add(plane);
    return () => {
      node.obj.remove(plane);
    };
  }, [model]);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime / 4;
    const i = Math.floor(t) % textures.length;
    const u = mesh.current?.material.uniforms;
    if (!u) return;
    u.uA.value = textures[i];
    u.uB.value = textures[(i + 1) % textures.length];
    u.uMix.value = ramp(t % 1, 0.78, 1) * 1.05;
    u.uSpan.value = ramp(progress.get(), 0.42, 0.56);
  });

  return (
    <mesh ref={mesh} position={[0, 0, 0.012]}>
      <planeGeometry args={[5.97, 3.36]} />
      <shaderMaterial
        vertexShader={vertex}
        fragmentShader={fragment}
        uniforms={uniforms}
        toneMapped={false}
      />
    </mesh>
  );
}

function Second({ page, progress, textures }) {
  const group = useRef(null);
  const [model, setModel] = useState(null);
  useFrame(() => {
    const t = ramp(progress.get(), 0.4, 0.58);
    group.current.visible = t > 0;
    group.current.position.set(6.18 + (1 - t) * 14, 0, (1 - t) * 3);
    group.current.rotation.y = (1 - t) * -1.2;
  });
  return (
    <group ref={group}>
      <ExplodedModel name="monitor_red_eagle" accent={page.accent} onReady={setModel} />
      <Screen model={model} side={1} progress={progress} textures={textures} />
    </group>
  );
}

export default function MonitorStage(props) {
  const { progress, page } = props;
  const textures = useMemo(() => {
    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin('anonymous');
    return GAMES.map(({ hero }) => {
      const texture = loader.load(hero);
      texture.colorSpace = THREE.SRGBColorSpace;
      return texture;
    });
  }, []);
  useEffect(() => () => textures.forEach((t) => t.dispose()), [textures]);

  return (
    <HeroStage
      {...props}
      model="monitor_red_eagle"
      shots={SHOTS}
      curve={(p) => plateau(p, 0.12, 0.3, 0.38, 0.46) * 0.75}
      bloom={0.5}
    >
      {({ loaded }) => (
        <>
          <Screen model={loaded} side={0} progress={progress} textures={textures} />
          <Second page={page} progress={progress} textures={textures} />
        </>
      )}
    </HeroStage>
  );
}

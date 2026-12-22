import { asset } from '@/shared/lib/asset.js';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import HeroStage from '@/shared/three/HeroStage.jsx';
import { plateau, ramp } from '@/shared/three/math.js';

const SHOTS = [
  { at: 0, az: -34, el: 14, zoom: 0.86, shift: 0.16, lift: 0.04 },
  { at: 0.12, az: -26, el: 16, zoom: 0.95 },
  { at: 0.4, az: -52, el: 20, zoom: 1.1 },
  { at: 0.62, az: -128, el: 16, zoom: 1.1 },
  { at: 0.8, az: -8, el: 12, zoom: 0.62, y: 0.75, z: -0.4 },
  { at: 1, az: 0, el: 6, zoom: 0.56, y: 0.95, z: -0.4 },
];

const COLS = 64;
const ROWS = 36;

const vertex = /* glsl */ `
  attribute vec3 aCell; attribute vec4 aRand;
  uniform float uT, uTime; varying vec2 vUv; varying float vLit;
  // Chaque éclat part de la puce, tourbillonne, puis prend sa place dans l'image.
  void main() {
    float t = smoothstep(0., 1., clamp(uT * 1.9 - aRand.x * .9, 0., 1.));
    vec3 goal = vec3((aCell.xy - .5) * vec2(5.4, 3.0375), 0.) + vec3(0., 2.05, -1.35);
    vec3 from = vec3(-.2, 0., -.2) + (aRand.yzw - .5) * .25;
    float a = (1. - t) * (aRand.y * 9. + uTime * .6);
    vec3 swirl = vec3(cos(a), sin(a * 1.3) + .6, sin(a)) * (1. - t) * t * (3. + aRand.z * 5.);
    vec3 p = mix(from, goal, t) + swirl;
    float s = mix(.25, 1., t) * step(.001, uT);
    vec2 size = vec2(5.4 / ${COLS}., 3.0375 / ${ROWS}.) * s;
    vUv = aCell.xy + (uv - .5) * vec2(1. / ${COLS}., 1. / ${ROWS}.);
    vLit = 1. - t;
    vec4 mv = modelViewMatrix * vec4(p + vec3(position.xy * size, 0.), 1.);
    gl_Position = projectionMatrix * mv;
  }`;
const fragment = /* glsl */ `
  uniform sampler2D uMap; uniform vec3 uAccent; varying vec2 vUv; varying float vLit;
  void main() {
    vec3 c = texture2D(uMap, vUv).rgb;
    gl_FragColor = vec4(mix(c * 1.15, uAccent * 2.4, vLit), 1.);
  }`;

// 2304 éclats sortent de la puce et composent une vraie image de jeu.
function ImageBurst({ progress, accent }) {
  const material = useRef(null);
  const map = useTexture(asset('/assets/images/rtx/cyberpunk_rtx_on.webp'));
  const { cells, rand } = useMemo(() => {
    const n = COLS * ROWS;
    const cellsArray = new Float32Array(n * 3);
    const randArray = new Float32Array(n * 4);
    const random = seeded(7);
    for (let i = 0; i < n; i++) {
      cellsArray[i * 3] = ((i % COLS) + 0.5) / COLS;
      cellsArray[i * 3 + 1] = (Math.floor(i / COLS) + 0.5) / ROWS;
      for (let k = 0; k < 4; k++) randArray[i * 4 + k] = random();
    }
    return { cells: cellsArray, rand: randArray };
  }, []);
  const uniforms = useMemo(
    () => ({
      uT: { value: 0 },
      uTime: { value: 0 },
      uMap: { value: map },
      uAccent: { value: new THREE.Color(accent) },
    }),
    [map, accent],
  );

  useFrame(({ clock }) => {
    if (!material.current) return;
    material.current.uniforms.uT.value = ramp(progress.get(), 0.68, 0.97);
    material.current.uniforms.uTime.value = clock.elapsedTime;
  });

  return (
    <mesh frustumCulled={false}>
      <instancedBufferGeometry instanceCount={COLS * ROWS}>
        <bufferAttribute
          attach="attributes-position"
          args={[new Float32Array([-0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0]), 3]}
        />
        <bufferAttribute
          attach="attributes-uv"
          args={[new Float32Array([0, 0, 1, 0, 1, 1, 0, 1]), 2]}
        />
        <bufferAttribute attach="index" args={[new Uint16Array([0, 1, 2, 0, 2, 3]), 1]} />
        <instancedBufferAttribute attach="attributes-aCell" args={[cells, 3]} />
        <instancedBufferAttribute attach="attributes-aRand" args={[rand, 4]} />
      </instancedBufferGeometry>
      <shaderMaterial
        ref={material}
        vertexShader={vertex}
        fragmentShader={fragment}
        uniforms={uniforms}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

function seeded(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

export default function GpuStage(props) {
  const { progress } = props;
  const curve = (p) => plateau(p, 0.12, 0.36, 0.6, 0.76);
  return (
    <HeroStage
      {...props}
      model="gpu_rtx5080"
      shots={SHOTS}
      curve={curve}
      spin={() => 0.5 + ramp(progress.get(), 0.6, 0.85) * 2.6}
      animate={(nodes, { t }) => {
        // La puce s'illumine quand la carte se met à calculer.
        const heat = ramp(progress.get(), 0.42, 0.62);
        const die = nodes.puce?.mats.die;
        if (die) {
          die.emissive.set(props.page.accent);
          die.emissiveIntensity = heat * (2.4 + Math.sin(t * 9) * 0.6);
        }
      }}
    >
      {() => <ImageBurst progress={progress} accent={props.page.accent} />}
    </HeroStage>
  );
}

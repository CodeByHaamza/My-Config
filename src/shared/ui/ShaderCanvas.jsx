import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '@/shared/hooks/usePrefersReducedMotion.js';

const VERTEX = 'attribute vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }';
const HEADER = `precision highp float;
uniform vec2 uRes; uniform float uTime; uniform vec2 uMouse;
float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
  return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
float fbm(vec2 p){ float v = 0., a = .5; for(int i=0;i<5;i++){ v += a*noise(p); p = p*2.03 + 7.1; a *= .5; } return v; }
`;

function compile(gl, type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS))
    console.error('Shader invalide :', gl.getShaderInfoLog(shader));
  return shader;
}

// Fond animé en plein cadre, sans three.js : un seul fragment shader. `values`
// (nombres) est lu à chaque image, avec un lissage pour les transitions.
export default function ShaderCanvas({ fragment, values, scale = 0.6, className = '' }) {
  const canvas = useRef(null);
  const live = useRef(values ?? {});
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    live.current = values ?? {};
  }, [values]);

  useEffect(() => {
    const el = canvas.current;
    const gl = el.getContext?.('webgl', {
      alpha: true,
      antialias: false,
      premultipliedAlpha: false,
    });
    if (!gl) return undefined;
    const names = Object.keys(live.current);
    const source = HEADER + names.map((n) => `uniform float ${n};`).join('') + fragment;
    const program = gl.createProgram();
    gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VERTEX));
    gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, source));
    gl.linkProgram(program);
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const slot = gl.getAttribLocation(program, 'p');
    gl.enableVertexAttribArray(slot);
    gl.vertexAttribPointer(slot, 2, gl.FLOAT, false, 0, 0);
    const at = (name) => gl.getUniformLocation(program, name);
    const where = Object.fromEntries(['uRes', 'uTime', 'uMouse', ...names].map((n) => [n, at(n)]));
    const shown = { ...live.current };
    const mouse = [0.5, 0.5];
    let frame = 0;
    let visible = true;

    const resize = () => {
      el.width = Math.max(1, Math.round(el.clientWidth * scale));
      el.height = Math.max(1, Math.round(el.clientHeight * scale));
      gl.viewport(0, 0, el.width, el.height);
    };
    const draw = (now) => {
      for (const name of names) {
        shown[name] += (live.current[name] - shown[name]) * (reduced ? 1 : 0.06);
        gl.uniform1f(where[name], shown[name]);
      }
      gl.uniform2f(where.uRes, el.width, el.height);
      gl.uniform2f(where.uMouse, mouse[0], mouse[1]);
      gl.uniform1f(where.uTime, reduced ? 12 : now / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (visible) frame = requestAnimationFrame(draw);
    };
    const move = (event) => {
      const rect = el.getBoundingClientRect();
      mouse[0] = (event.clientX - rect.left) / rect.width;
      mouse[1] = 1 - (event.clientY - rect.top) / rect.height;
    };
    const sizes = new ResizeObserver(resize);
    sizes.observe(el);
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      visible = entry.isIntersecting;
      if (visible) frame = requestAnimationFrame(draw);
    });
    observer.observe(el);
    window.addEventListener('pointermove', move, { passive: true });
    resize();
    return () => {
      cancelAnimationFrame(frame);
      visible = false;
      sizes.disconnect();
      observer.disconnect();
      window.removeEventListener('pointermove', move);
      gl.deleteProgram(program);
    };
  }, [fragment, scale, reduced]);

  return <canvas ref={canvas} className={className} aria-hidden="true" />;
}

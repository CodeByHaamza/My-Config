import { describe, it, expect } from 'vitest';
import { gpuSpecs, gpuBenchmarks } from '@/features/hardware/data/gpu.js';

describe('données GPU', () => {
  it('expose au moins 6 specs avec label et valeur', () => {
    expect(gpuSpecs.length).toBeGreaterThanOrEqual(6);
    for (const spec of gpuSpecs) {
      expect(spec.label).toBeTruthy();
      expect(spec.value).toBeTruthy();
    }
  });

  it('couvre les 3 jeux de la v1 avec 3 résolutions chacun', () => {
    expect(gpuBenchmarks.map((b) => b.id)).toEqual(['cyberpunk', 'rdr2', 'revillage']);
    for (const bench of gpuBenchmarks) {
      expect(bench.data.map((d) => d.resolution)).toEqual(['1080p', '1440p', '4K']);
    }
  });

  it('le DLSS fait toujours mieux que le rendu natif', () => {
    for (const bench of gpuBenchmarks) {
      for (const { natif, dlss } of bench.data) {
        expect(dlss).toBeGreaterThan(natif);
      }
    }
  });
});

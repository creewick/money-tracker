import { describe, expect, it } from 'vitest';
import { donutBandPath } from './donutBandPath';

const arcFlags = (path: string): string[] =>
  [...path.matchAll(/A [\d.]+ [\d.]+ 0 (\d) (\d)/g)].map((m) => `${m[1] ?? ''}${m[2] ?? ''}`);

describe('donutBandPath', () => {
  it('draws the short way when the edges trimmed by corners stay under half a turn', () => {
    const [outerEdge, , , innerEdge] = arcFlags(donutBandPath(0, 52));
    expect(outerEdge).toBe('01');
    expect(innerEdge).toBe('00');
  });

  it('draws the long way when the trimmed edges exceed half a turn', () => {
    const [outerEdge, , , innerEdge] = arcFlags(donutBandPath(0, 70));
    expect(outerEdge).toBe('11');
    expect(innerEdge).toBe('10');
  });

  it('keeps the short way for a part under half', () => {
    const [outerEdge, , , innerEdge] = arcFlags(donutBandPath(10, 30));
    expect(outerEdge).toBe('01');
    expect(innerEdge).toBe('00');
  });
});

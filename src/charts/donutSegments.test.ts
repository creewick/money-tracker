import { describe, expect, it } from 'vitest';
import { donutSegments } from './donutSegments';
import { groupDonutParts } from './groupDonutParts';

describe('donut', () => {
  it('keeps the six biggest parts and puts small ones into a grey rest', () => {
    const parts = [40, 20, 10, 10, 8, 6, 3, 2, 1].map((value, index) => ({
      value,
      color: `c${String(index)}`,
    }));
    expect(groupDonutParts(parts).map((p) => [p.value, p.color])).toEqual([
      [40, 'c0'],
      [20, 'c1'],
      [10, 'c2'],
      [10, 'c3'],
      [8, 'c4'],
      [6, 'c5'],
      [6, 'var(--fill-2)'],
    ]);
  });

  it('lays the parts round the ring in order, with gaps between them', () => {
    const segments = donutSegments([
      { value: 3, color: 'a' },
      { value: 1, color: 'b' },
    ]);
    expect(segments).toHaveLength(2);
    expect(segments[0]?.start).toBeGreaterThan(0);
    expect((segments[0]?.start ?? 0) + (segments[0]?.length ?? 0)).toBeLessThan(75);
    expect(segments[1]?.start).toBeGreaterThan(75);
  });

  it('draws a single part as the whole ring and nothing for no spending', () => {
    expect(donutSegments([{ value: 5, color: 'a' }])).toEqual([
      { key: 0, color: 'a', start: 0, length: 100 },
    ]);
    expect(donutSegments([])).toEqual([]);
  });

  it('keeps a small part on the ring instead of dropping it', () => {
    const segments = donutSegments([
      { value: 64, color: 'a' },
      { value: 17, color: 'b' },
      { value: 14, color: 'c' },
      { value: 5, color: 'gray' },
    ]);
    expect(segments.map((s) => s.color)).toEqual(['a', 'b', 'c', 'gray']);
    expect(segments[3]?.length).toBeCloseTo(3.9);
  });
});

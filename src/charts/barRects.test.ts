import { describe, expect, it } from 'vitest';
import { barRects } from './barRects';
import { CHART_BOX } from './CHART_BOX';

describe('barRects', () => {
  it('fills the whole chart width with seven bars and a fixed gap', () => {
    const rects = barRects([1, 2, 3, 4, 5, 6, 7]);
    const last = rects.at(-1);
    expect(rects).toHaveLength(7);
    expect((last?.x ?? 0) + (last?.width ?? 0)).toBeCloseTo(CHART_BOX.width);
  });

  it('keeps the slot of a day without data empty', () => {
    const rects = barRects([5, null, 0, 5, 5, 5, 5]);
    expect(rects.map((rect) => rect.key)).toEqual([0, 3, 4, 5, 6]);
  });

  it('lifts a small bar to the minimum height', () => {
    expect(barRects([1000, 1])[1]?.height).toBe(3);
  });
});

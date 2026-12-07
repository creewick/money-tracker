import { describe, expect, it } from 'vitest';
import { approachShape } from './approachShape';

describe('approachShape', () => {
  it('moves every value by the given share of the way', () => {
    expect(approachShape([1, 1, 0, 0], [2, 3, 4, -4], 0.5)).toEqual([1.5, 2, 2, -2]);
  });
});

import { describe, expect, it } from 'vitest';
import { bandAngles } from './bandAngles';
import { DONUT_RING } from './DONUT_RING';

describe('bandAngles', () => {
  it('rounds a long part fully and a short one only as much as it fits', () => {
    expect(bandAngles(0, 40).corner).toBe(DONUT_RING.corner);
    const short = bandAngles(0, 2).corner;
    expect(short).toBeGreaterThan(0);
    expect(short).toBeLessThan(DONUT_RING.corner);
    expect(bandAngles(0, 1).corner).toBeLessThan(short);
  });
});

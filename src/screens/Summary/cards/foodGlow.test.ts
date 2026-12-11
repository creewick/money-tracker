import { describe, expect, it } from 'vitest';
import { findPaletteColor } from '../../../domain/palette/findPaletteColor';
import { foodGlow } from './foodGlow';

describe('foodGlow', () => {
  it('takes the green color when food is mostly at home', () => {
    expect(foodGlow(0.2).hue).toBe(findPaletteColor('green').hue);
  });

  it('takes the orange color when food is mostly out', () => {
    expect(foodGlow(0.8).hue).toBe(findPaletteColor('orange').hue);
  });
});

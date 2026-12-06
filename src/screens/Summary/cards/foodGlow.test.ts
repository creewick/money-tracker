import { describe, expect, it } from 'vitest';
import { CARD_HUES } from './CARD_HUES';
import { foodGlow } from './foodGlow';

describe('foodGlow', () => {
  it('is green when food is mostly at home', () => {
    expect(foodGlow(0.2)).toEqual({ hue: CARD_HUES.foodHome, warm: false });
  });

  it('is yellow when food is mostly out', () => {
    expect(foodGlow(0.8)).toEqual({ hue: CARD_HUES.foodOut, warm: true });
  });
});

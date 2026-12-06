import { describe, expect, it } from 'vitest';
import { CARD_HUES } from './CARD_HUES';
import { ruleHue } from './ruleHue';

describe('ruleHue', () => {
  it('takes the color of the kind furthest above its norm', () => {
    expect(ruleHue({ need: 55, want: 40, save: 5 })).toBe(CARD_HUES.ruleWant);
  });

  it('keeps the card color when nothing is above the norm', () => {
    expect(ruleHue({ need: 50, want: 30, save: 20 })).toBe(CARD_HUES.rule);
  });
});

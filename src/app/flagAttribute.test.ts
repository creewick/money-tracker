import { describe, expect, it } from 'vitest';
import { flagAttribute } from './flagAttribute';

describe('flagAttribute', () => {
  it('включённый флаг — on', () => {
    expect(flagAttribute(true)).toBe('on');
  });

  it('выключенный флаг — off', () => {
    expect(flagAttribute(false)).toBe('off');
  });
});

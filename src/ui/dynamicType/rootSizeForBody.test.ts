import { describe, expect, it } from 'vitest';
import { rootSizeForBody } from './rootSizeForBody';

describe('rootSizeForBody', () => {
  it('keeps the design size at the size the layout was made for', () => {
    expect(rootSizeForBody(19)).toBe(17);
  });

  it('shrinks below the design size at the default and smaller text sizes', () => {
    expect(rootSizeForBody(17)).toBeCloseTo(15.21, 2);
    expect(rootSizeForBody(14)).toBeCloseTo(12.53, 2);
  });

  it('grows at larger text sizes', () => {
    expect(rootSizeForBody(23)).toBeCloseTo(20.58, 2);
  });
});

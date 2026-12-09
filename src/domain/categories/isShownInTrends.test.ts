import { describe, expect, it } from 'vitest';
import { isShownInTrends } from './isShownInTrends';

describe('isShownInTrends', () => {
  it('is shown by default', () => {
    expect(isShownInTrends({})).toBe(true);
  });

  it('is shown when enabled explicitly', () => {
    expect(isShownInTrends({ showInTrends: true })).toBe(true);
  });

  it('is hidden when disabled', () => {
    expect(isShownInTrends({ showInTrends: false })).toBe(false);
  });
});

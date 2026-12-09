import { describe, expect, it } from 'vitest';
import { canShowInTrends } from './canShowInTrends';

describe('canShowInTrends', () => {
  it.each(['none', 'cash', 'transfer_in', 'transfer_out'])('forbids %s', (id) => {
    expect(canShowInTrends({ id })).toBe(false);
  });

  it('allows a sorted category', () => {
    expect(canShowInTrends({ id: 'groceries' })).toBe(true);
  });
});

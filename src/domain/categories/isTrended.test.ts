import { describe, expect, it } from 'vitest';
import { isTrended } from './isTrended';

describe('isTrended', () => {
  it('is on for a sorted category by default', () => {
    expect(isTrended({ id: 'groceries' })).toBe(true);
  });

  it('is off when the category is switched off', () => {
    expect(isTrended({ id: 'groceries', showInTrends: false })).toBe(false);
  });

  it('is off for an unsorted category even when switched on', () => {
    expect(isTrended({ id: 'cash', showInTrends: true })).toBe(false);
  });
});

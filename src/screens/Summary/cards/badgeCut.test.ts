import { describe, expect, it } from 'vitest';
import { badgeCut } from './badgeCut';

describe('badgeCut', () => {
  it('widens the badge and its cut with every digit', () => {
    expect([badgeCut(5).width, badgeCut(23).width, badgeCut(120).width]).toEqual([22, 30, 38]);
    expect(badgeCut(23).mask).not.toBe(badgeCut(5).mask);
  });
});

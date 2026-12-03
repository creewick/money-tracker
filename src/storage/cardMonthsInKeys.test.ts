import { describe, expect, it } from 'vitest';
import { cardMonthsInKeys } from './cardMonthsInKeys';

describe('cardMonthsInKeys', () => {
  it('lists the months stored for the account, ignoring parts and other accounts', () => {
    const keys = [
      'card_a1_2026_11',
      'card_a1_2026_11_0',
      'card_a1_2025_12',
      'card_a12_2026_10',
      'deposit_a1',
      'accounts',
    ];
    expect(cardMonthsInKeys(keys, 'a1')).toEqual(['2026-11', '2025-12']);
  });
});

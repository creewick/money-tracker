import { describe, expect, it } from 'vitest';
import type { Account } from './Account';
import { byBalance } from './byBalance';

const account = (id: string, value: number | null): Account => ({
  id,
  kind: 'card',
  bank: 'kaspi',
  name: id,
  color: 'red',
  icon: 'wallet',
  identifier: null,
  inBudget: true,
  balance: value === null ? null : { date: '2030-03-01', value },
});

describe('byBalance', () => {
  it('puts the largest first and unknown balances last', () => {
    const sorted = byBalance([account('a', 1), account('b', null), account('c', 5)]);
    expect(sorted.map((a) => a.id)).toEqual(['c', 'a', 'b']);
  });
});

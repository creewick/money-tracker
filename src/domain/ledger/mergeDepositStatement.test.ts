import { describe, expect, it } from 'vitest';
import type { DepositStatement } from '../statement/DepositStatement';
import { mergeDepositStatement } from './mergeDepositStatement';

const statement: DepositStatement = {
  kind: 'deposit',
  bank: 'kaspi',
  iban: null,
  contract: null,
  from: '2026-11-01',
  to: '2026-11-30',
  opening: 100,
  closing: 120,
  balances: [
    { date: '2026-11-01', value: 100 },
    { date: '2026-11-30', value: 120 },
  ],
  interest: [{ date: '2026-11-30', value: 20 }],
};

describe('mergeDepositStatement', () => {
  it('replaces the statement period and keeps days outside it', () => {
    const history = {
      balances: [
        { date: '2026-10-31', value: 90 },
        { date: '2026-11-15', value: 999 },
      ],
      interest: [{ date: '2026-10-31', value: 5 }],
    };
    expect(mergeDepositStatement(history, statement)).toEqual({
      balances: [
        { date: '2026-10-31', value: 90 },
        { date: '2026-11-01', value: 100 },
        { date: '2026-11-30', value: 120 },
      ],
      interest: [
        { date: '2026-10-31', value: 5 },
        { date: '2026-11-30', value: 20 },
      ],
    });
  });
});

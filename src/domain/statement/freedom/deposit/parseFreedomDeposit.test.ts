import { describe, expect, it } from 'vitest';
import { parseSingle } from '../../parseSingle.testing';
import { depositStatement, FAKE_DEPOSIT_IBAN } from './freedomDeposit.testing';

describe('parseFreedomDeposit', () => {
  it('reads the account, bounds, daily balances and interest', () => {
    expect(parseSingle(depositStatement('2 512.50 ₸'))).toEqual({
      kind: 'deposit',
      bank: 'freedom',
      iban: FAKE_DEPOSIT_IBAN,
      contract: null,
      from: '2030-03-01',
      to: '2030-03-31',
      opening: 1000,
      closing: 2512.5,
      balances: [
        { date: '2030-03-01', value: 1000 },
        { date: '2030-03-02', value: 3000 },
        { date: '2030-03-03', value: 2512.5 },
      ],
      interest: [{ date: '2030-03-03', value: 12.5 }],
      topUps: [{ date: '2030-03-02', value: 2000 }],
    });
  });

  it('refuses a statement whose operations do not add up', () => {
    expect(() => parseSingle(depositStatement('9.00 ₸'))).toThrow('Не сходится итог');
  });
});

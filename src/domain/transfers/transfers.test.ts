import { describe, expect, it } from 'vitest';
import { cardOperations } from './cardOperations';
import { findFundingCard } from './findFundingCard';
import { findMissingTransfers } from './findMissingTransfers';
import { isCovered } from './isCovered';
import { ledger } from './transfers.testing';
import { unmatchedTopUps } from './unmatchedTopUps';
import { withMissingTransfers } from './withMissingTransfers';
import { withTransfersInMonth } from './withTransfersInMonth';

describe('missing deposit transfers', () => {
  it('skips top ups that already have a debit, one for one', () => {
    const topUp = { date: '2030-03-03', value: 500 };
    expect(unmatchedTopUps([topUp, topUp], [{ date: '2030-03-03', amount: -500 }])).toEqual([
      topUp,
    ]);
  });

  it('takes the only card and only the days its statements cover', () => {
    const [, saving] = ledger.accounts;
    expect(saving && findFundingCard(ledger, saving)).toBe('card');
    expect(isCovered(ledger, 'card', '2030-04-03')).toBe(false);
    expect(findMissingTransfers(ledger)).toEqual([
      { accountId: 'card', date: '2030-03-03', amount: -500 },
    ]);
  });

  it('adds the debit and raises the balances before it', () => {
    const patched = withMissingTransfers(ledger);
    expect(cardOperations(patched, 'card')).toMatchObject([{ type: 'own_out', amount: -500 }]);
    const balances = patched.cardMonths.get('card')?.get('2030-03')?.balances;
    expect(balances?.map((b) => b.value)).toEqual([100, 100]);
  });

  it('leaves a month without transfers as it was', () => {
    const data = { operations: [], balances: [], sources: [] };
    expect(withTransfersInMonth({ month: '2030-01', data }, [])).toEqual(data);
  });
});

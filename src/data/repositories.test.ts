import { beforeEach, describe, expect, it } from 'vitest';
import { createAccountFor } from '../domain/accounts/createAccountFor';
import type { CardMonth } from '../domain/ledger/CardMonth';
import { createLocalStore } from '../storage/createLocalStore';
import { withLimits } from '../storage/withLimits';
import { loadAccounts } from './loadAccounts';
import { loadCardMonths } from './loadCardMonths';
import { loadDepositHistory } from './loadDepositHistory';
import { saveAccounts } from './saveAccounts';
import { saveCardMonths } from './saveCardMonths';
import { saveDepositHistory } from './saveDepositHistory';

const store = withLimits(createLocalStore(localStorage, 'p:'));

const month: CardMonth = {
  operations: [
    {
      key: '2026-11-02|-500|TEST CAFE|#1',
      date: '2026-11-02',
      amount: -500,
      type: 'buy',
      merchant: 'TEST CAFE',
      note: '',
    },
    {
      key: '2026-11-01|-20|Test Person|За обед#0',
      date: '2026-11-01',
      amount: -20,
      type: 'transfer',
      merchant: 'Test Person',
      note: 'За обед',
    },
  ],
  balances: [{ date: '2026-11-01', value: 100 }],
  sources: [{ from: '2026-11-01', to: '2026-11-02', opening: null, closing: 80 }],
};

describe('repositories', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('saves and loads accounts', async () => {
    const card = createAccountFor(
      {
        kind: 'card',
        bank: 'kaspi',
        iban: null,
        from: 'a',
        to: 'b',
        opening: null,
        closing: null,
        operations: [],
      },
      'a1',
    );
    await saveAccounts(store, [card]);
    expect(await loadAccounts(store)).toEqual([card]);
  });

  it('starts with no accounts', async () => {
    expect(await loadAccounts(store)).toEqual([]);
  });

  it('saves card months compactly and restores the operation keys', async () => {
    await saveCardMonths(store, 'a1', new Map([['2026-11', month]]));
    expect(await store.keys()).toContain('card_a1_2026_11');
    const loaded = await loadCardMonths(store, { accountId: 'a1', months: ['2026-10', '2026-11'] });
    expect([...loaded.keys()]).toEqual(['2026-11']);
    expect(loaded.get('2026-11')).toEqual(month);
  });

  it('saves and loads deposit history, empty when there is none', async () => {
    expect(await loadDepositHistory(store, 'd1')).toEqual({ balances: [], interest: [] });
    const history = {
      balances: [{ date: '2026-11-30', value: 120 }],
      interest: [{ date: '2026-11-30', value: 20 }],
    };
    await saveDepositHistory(store, 'd1', history);
    expect(await loadDepositHistory(store, 'd1')).toEqual(history);
  });

  it('rejects stored data of an unknown shape', async () => {
    await store.set('accounts', '1');
    await store.set('accounts_0', '[{"id":1}]');
    await expect(loadAccounts(store)).rejects.toThrow();
  });
});

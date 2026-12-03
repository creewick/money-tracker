import { beforeEach, describe, expect, it, vi } from 'vitest';
import { loadAccounts } from '../data/loadAccounts';
import { loadCardMonths } from '../data/loadCardMonths';
import { loadDepositHistory } from '../data/loadDepositHistory';
import type { CardStatement } from '../domain/statement/CardStatement';
import type { DepositStatement } from '../domain/statement/DepositStatement';
import { createLocalStore } from '../storage/createLocalStore';
import { withLimits } from '../storage/withLimits';
import type { AccountChoice, ImportContext } from './ImportContext';
import { importStatement } from './importStatement';

const card: CardStatement = {
  kind: 'card',
  bank: 'kaspi',
  iban: 'KZ00TEST000000000001',
  from: '2026-11-01',
  to: '2026-11-02',
  opening: null,
  closing: 900,
  operations: [
    {
      key: '2026-11-02|-100|TEST SHOP|#0',
      date: '2026-11-02',
      amount: -100,
      type: 'buy',
      merchant: 'TEST SHOP',
      note: '',
    },
  ],
};

const deposit: DepositStatement = {
  kind: 'deposit',
  bank: 'kaspi',
  iban: null,
  contract: 'D00000000-001',
  from: '2026-11-01',
  to: '2026-11-30',
  opening: 100,
  closing: 120,
  balances: [{ date: '2026-11-30', value: 120 }],
  interest: [{ date: '2026-11-30', value: 20 }],
};

function context(choice: AccountChoice = 'new'): ImportContext {
  let next = 0;
  return {
    store: withLimits(createLocalStore(localStorage, 'p:')),
    chooseAccount: vi.fn(() => Promise.resolve(choice)),
    newId: () => `id${String((next += 1))}`,
  };
}

describe('importStatement', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('creates the first account without asking and stores its operations', async () => {
    const ctx = context();
    const result = await importStatement(card, ctx);
    expect(ctx.chooseAccount).not.toHaveBeenCalled();
    expect(result).toMatchObject({
      added: 1,
      account: { id: 'id1', name: 'Kaspi Gold', balance: { date: '2026-11-02', value: 900 } },
    });
    expect(await loadAccounts(ctx.store)).toHaveLength(1);
    const months = await loadCardMonths(ctx.store, { accountId: 'id1', months: ['2026-11'] });
    expect(months.get('2026-11')?.operations).toHaveLength(1);
  });

  it('recognises the account by its IBAN next time', async () => {
    const ctx = context();
    await importStatement(card, ctx);
    const again = await importStatement(card, ctx);
    expect(ctx.chooseAccount).not.toHaveBeenCalled();
    expect(again).toMatchObject({ added: 0, account: { id: 'id1' } });
  });

  it('asks which account an unrecognised statement belongs to', async () => {
    const ctx = context();
    await importStatement({ ...card, iban: null }, ctx);
    const picked = (await loadAccounts(ctx.store))[0];
    const asking = { ...context(picked ?? null), store: ctx.store };
    const result = await importStatement({ ...card, iban: 'KZ00TEST000000000009' }, asking);
    expect(asking.chooseAccount).toHaveBeenCalledOnce();
    expect(result?.account).toMatchObject({ id: 'id1', identifier: 'KZ00TEST000000000009' });
  });

  it('stores nothing when the choice is cancelled', async () => {
    const ctx = context();
    await importStatement({ ...card, iban: null }, ctx);
    const cancelling = { ...context(null), store: ctx.store };
    expect(
      await importStatement(
        { ...card, iban: null, from: '2026-12-01', to: '2026-12-01' },
        cancelling,
      ),
    ).toBeNull();
    expect(await loadCardMonths(ctx.store, { accountId: 'id1', months: ['2026-12'] })).toEqual(
      new Map(),
    );
  });

  it('keeps deposits apart from cards and stores their history', async () => {
    const ctx = context();
    await importStatement(card, ctx);
    const result = await importStatement(deposit, ctx);
    expect(ctx.chooseAccount).not.toHaveBeenCalled();
    expect(result?.account).toMatchObject({
      id: 'id2',
      kind: 'deposit',
      bank: 'kaspi',
      name: 'Депозит 001',
    });
    expect(await loadDepositHistory(ctx.store, 'id2')).toEqual({
      balances: deposit.balances,
      interest: deposit.interest,
    });
  });
});

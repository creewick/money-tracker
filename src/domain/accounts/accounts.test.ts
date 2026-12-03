import { describe, expect, it } from 'vitest';
import type { CardStatement } from '../statement/CardStatement';
import type { DepositStatement } from '../statement/DepositStatement';
import { accountTypeName } from './accountTypeName';
import { createAccountFor } from './createAccountFor';
import { findAccountFor } from './findAccountFor';
import { upsertAccount } from './upsertAccount';
import { withStatementApplied } from './withStatementApplied';

const card: CardStatement = {
  kind: 'card',
  bank: 'kaspi',
  iban: 'KZ00TEST000000000001',
  from: '2026-11-01',
  to: '2026-11-30',
  opening: 10,
  closing: 20,
  operations: [],
};

const deposit: DepositStatement = {
  kind: 'deposit',
  bank: 'kaspi',
  iban: 'KZ00TEST000000000002',
  contract: 'D00000000-007',
  from: '2026-11-01',
  to: '2026-11-30',
  opening: 100,
  closing: 120,
  balances: [],
  interest: [],
};

describe('accounts', () => {
  it('creates a card account named after Kaspi Gold', () => {
    expect(createAccountFor(card, 'a1')).toMatchObject({
      id: 'a1',
      kind: 'card',
      bank: 'kaspi',
      name: 'Kaspi Gold',
      identifier: card.iban,
      inBudget: true,
    });
  });

  it('names a deposit after the end of its contract and identifies it by the contract', () => {
    expect(createAccountFor(deposit, 'a2')).toMatchObject({
      name: 'Депозит 007',
      identifier: 'D00000000-007',
    });
  });

  it('finds the account of the same kind with the same identifier', () => {
    const accounts = [createAccountFor(card, 'a1'), createAccountFor(deposit, 'a2')];
    expect(findAccountFor(accounts, deposit)?.id).toBe('a2');
    expect(findAccountFor(accounts, { ...card, iban: 'KZ00TEST000000000009' })).toBeNull();
    expect(findAccountFor(accounts, { ...card, iban: null })).toBeNull();
  });

  it('takes the closing balance unless a later one is known, and learns the identifier', () => {
    const account = { ...createAccountFor(card, 'a1'), identifier: null };
    const applied = withStatementApplied(account, card);
    expect(applied).toMatchObject({
      identifier: card.iban,
      balance: { date: '2026-11-30', value: 20 },
    });
    const older = { ...card, to: '2026-10-31', closing: 5 };
    expect(withStatementApplied(applied, older).balance).toEqual({ date: '2026-11-30', value: 20 });
  });

  it('adds a new account and replaces an existing one', () => {
    const a = createAccountFor(card, 'a1');
    const renamed = { ...a, name: 'Карта' };
    expect(upsertAccount([a], renamed)).toEqual([renamed]);
    expect(upsertAccount([a], createAccountFor(deposit, 'a2')).map((x) => x.id)).toEqual([
      'a1',
      'a2',
    ]);
  });

  it('still recognises a renamed account by its identifier', () => {
    const renamed = { ...createAccountFor(deposit, 'a2'), name: 'Подушка' };
    expect(findAccountFor([renamed], deposit)?.id).toBe('a2');
  });

  it('names the account type after the bank and the kind of account', () => {
    expect(accountTypeName(createAccountFor(card, 'a1'))).toBe('Kaspi Gold');
    expect(accountTypeName(createAccountFor(deposit, 'a2'))).toBe('Kaspi Депозит');
  });
});

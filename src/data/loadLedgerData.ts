import type { Account } from '../domain/accounts/Account';
import type { CardMonth } from '../domain/ledger/CardMonth';
import type { DepositHistory } from '../domain/ledger/DepositHistory';
import type { KeyValueStore } from '../storage/KeyValueStore';
import type { LedgerData } from '../state/LedgerData';
import { loadCardMonths } from './loadCardMonths';
import { loadDepositHistory } from './loadDepositHistory';

type Query = { accounts: readonly Account[]; months: readonly string[] };
type CardEntry = readonly [string, ReadonlyMap<string, CardMonth>];
type DepositEntry = readonly [string, DepositHistory];

export async function loadLedgerData(store: KeyValueStore, query: Query): Promise<LedgerData> {
  const [cards, deposits] = await Promise.all([
    loadCards(store, query),
    loadDeposits(store, query),
  ]);
  return { cardMonths: new Map(cards), deposits: new Map(deposits) };
}

function loadCards(store: KeyValueStore, { accounts, months }: Query): Promise<CardEntry[]> {
  const cards = accounts.filter((a) => a.kind === 'card');
  return Promise.all(
    cards.map(
      async (a) => [a.id, await loadCardMonths(store, { accountId: a.id, months })] as const,
    ),
  );
}

function loadDeposits(store: KeyValueStore, { accounts }: Query): Promise<DepositEntry[]> {
  const deposits = accounts.filter((a) => a.kind === 'deposit');
  return Promise.all(
    deposits.map(async (a) => [a.id, await loadDepositHistory(store, a.id)] as const),
  );
}

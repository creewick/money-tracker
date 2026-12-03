import type { Account } from '../domain/accounts/Account';
import type { CardMonth } from '../domain/ledger/CardMonth';
import type { DepositHistory } from '../domain/ledger/DepositHistory';
import { cardMonthsInKeys } from '../storage/cardMonthsInKeys';
import type { KeyValueStore } from '../storage/KeyValueStore';
import type { LedgerData } from '../state/LedgerData';
import { loadCardMonths } from './loadCardMonths';
import { loadDepositHistory } from './loadDepositHistory';

type Accounts = readonly Account[];
type CardEntry = readonly [string, ReadonlyMap<string, CardMonth>];
type DepositEntry = readonly [string, DepositHistory];

export async function loadLedgerData(
  store: KeyValueStore,
  accounts: Accounts,
): Promise<LedgerData> {
  const cards = await loadCards(store, accounts);
  const deposits = await loadDeposits(store, accounts);
  return { cardMonths: new Map(cards), deposits: new Map(deposits) };
}

async function loadCards(store: KeyValueStore, accounts: Accounts): Promise<CardEntry[]> {
  const keys = await store.keys();
  const cards = accounts.filter((a) => a.kind === 'card');
  return Promise.all(cards.map((a) => loadCard(store, a.id, cardMonthsInKeys(keys, a.id))));
}

async function loadCard(
  store: KeyValueStore,
  accountId: string,
  months: string[],
): Promise<CardEntry> {
  return [accountId, await loadCardMonths(store, { accountId, months })];
}

function loadDeposits(store: KeyValueStore, accounts: Accounts): Promise<DepositEntry[]> {
  const deposits = accounts.filter((a) => a.kind === 'deposit');
  return Promise.all(
    deposits.map(async (a) => [a.id, await loadDepositHistory(store, a.id)] as const),
  );
}

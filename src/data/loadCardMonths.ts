import type { CardMonth } from '../domain/ledger/CardMonth';
import { decodeCardMonth } from '../storage/codecs/decodeCardMonth';
import type { KeyValueStore } from '../storage/KeyValueStore';
import { readJson } from '../storage/readJson';
import { storedCardMonthSchema } from '../storage/schemas/storedCardMonthSchema';
import { STORAGE_KEYS } from '../storage/STORAGE_KEYS';

type MonthsQuery = { accountId: string; months: readonly string[] };
type Entry = readonly [string, CardMonth];

export async function loadCardMonths(
  store: KeyValueStore,
  query: MonthsQuery,
): Promise<Map<string, CardMonth>> {
  const loaded = await Promise.all(
    query.months.map((month) => loadMonth(store, query.accountId, month)),
  );
  return new Map(loaded.filter((entry) => entry !== null));
}

async function loadMonth(
  store: KeyValueStore,
  accountId: string,
  month: string,
): Promise<Entry | null> {
  const key = STORAGE_KEYS.cardMonth(accountId, month);
  const stored = await readJson(store, key, storedCardMonthSchema);
  return stored === null ? null : [month, decodeCardMonth(stored)];
}

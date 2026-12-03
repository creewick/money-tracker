import type { CardMonth } from '../domain/ledger/CardMonth';
import { encodeCardMonth } from '../storage/codecs/encodeCardMonth';
import type { KeyValueStore } from '../storage/KeyValueStore';
import { STORAGE_KEYS } from '../storage/STORAGE_KEYS';
import { writeJson } from '../storage/writeJson';

type Months = ReadonlyMap<string, CardMonth>;

export async function saveCardMonths(
  store: KeyValueStore,
  accountId: string,
  months: Months,
): Promise<void> {
  const writes = [...months].map(([month, data]) =>
    writeJson(store, STORAGE_KEYS.cardMonth(accountId, month), encodeCardMonth(data)),
  );
  await Promise.all(writes);
}

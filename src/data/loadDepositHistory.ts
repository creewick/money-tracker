import type { DepositHistory } from '../domain/ledger/DepositHistory';
import { decodeDepositHistory } from '../storage/codecs/decodeDepositHistory';
import type { KeyValueStore } from '../storage/KeyValueStore';
import { readJson } from '../storage/readJson';
import { storedDepositHistorySchema } from '../storage/schemas/storedDepositHistorySchema';
import { STORAGE_KEYS } from '../storage/STORAGE_KEYS';

const EMPTY_HISTORY: DepositHistory = { balances: [], interest: [] };

export async function loadDepositHistory(
  store: KeyValueStore,
  accountId: string,
): Promise<DepositHistory> {
  const key = STORAGE_KEYS.depositHistory(accountId);
  const stored = await readJson(store, key, storedDepositHistorySchema);
  return stored === null ? EMPTY_HISTORY : decodeDepositHistory(stored);
}

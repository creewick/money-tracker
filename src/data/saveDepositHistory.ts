import type { DepositHistory } from '../domain/ledger/DepositHistory';
import { encodeDepositHistory } from '../storage/codecs/encodeDepositHistory';
import type { KeyValueStore } from '../storage/KeyValueStore';
import { STORAGE_KEYS } from '../storage/STORAGE_KEYS';
import { writeJson } from '../storage/writeJson';

export async function saveDepositHistory(
  store: KeyValueStore,
  accountId: string,
  history: DepositHistory,
): Promise<void> {
  await writeJson(store, STORAGE_KEYS.depositHistory(accountId), encodeDepositHistory(history));
}

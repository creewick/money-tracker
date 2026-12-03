import type { Account } from '../domain/accounts/Account';
import type { KeyValueStore } from '../storage/KeyValueStore';
import { STORAGE_KEYS } from '../storage/STORAGE_KEYS';
import { writeJson } from '../storage/writeJson';

export async function saveAccounts(
  store: KeyValueStore,
  accounts: readonly Account[],
): Promise<void> {
  await writeJson(store, STORAGE_KEYS.accounts, accounts);
}

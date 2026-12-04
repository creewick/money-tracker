import { isAccountDataKey } from '../storage/isAccountDataKey';
import type { KeyValueStore } from '../storage/KeyValueStore';
import { deleteKeys } from './deleteKeys';

export async function deleteAccountData(store: KeyValueStore, accountId: string): Promise<void> {
  await deleteKeys(store, (key) => isAccountDataKey(key, accountId));
}

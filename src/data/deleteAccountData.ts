import { isAccountDataKey } from '../storage/isAccountDataKey';
import type { KeyValueStore } from '../storage/KeyValueStore';

export async function deleteAccountData(store: KeyValueStore, accountId: string): Promise<void> {
  const keys = (await store.keys()).filter((key) => isAccountDataKey(key, accountId));
  if (keys.length > 0) await store.remove(keys);
}

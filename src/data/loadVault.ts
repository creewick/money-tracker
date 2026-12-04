import type { VaultRecord } from '../security/VaultRecord';
import type { KeyValueStore } from '../storage/KeyValueStore';
import { readJson } from '../storage/readJson';
import { storedVaultSchema } from '../storage/schemas/storedVaultSchema';
import { STORAGE_KEYS } from '../storage/STORAGE_KEYS';

export async function loadVault(store: KeyValueStore): Promise<VaultRecord | null> {
  const stored = await readJson(store, STORAGE_KEYS.vault, storedVaultSchema);
  if (stored === null) return null;
  const { salt, wrappedKey, check, lockAfter } = stored;
  return { salt, wrappedKey, check, lockAfter };
}

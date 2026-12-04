import type { VaultRecord } from '../security/VaultRecord';
import type { KeyValueStore } from '../storage/KeyValueStore';
import { STORAGE_KEYS } from '../storage/STORAGE_KEYS';
import { writeJson } from '../storage/writeJson';

const VERSION = 1;

export async function saveVault(store: KeyValueStore, record: VaultRecord): Promise<void> {
  await writeJson(store, STORAGE_KEYS.vault, { v: VERSION, ...record });
}

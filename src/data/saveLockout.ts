import type { Lockout } from '../domain/passcode/Lockout';
import type { KeyValueStore } from '../storage/KeyValueStore';
import { STORAGE_KEYS } from '../storage/STORAGE_KEYS';
import { writeJson } from '../storage/writeJson';

const VERSION = 1;

export async function saveLockout(store: KeyValueStore, lockout: Lockout): Promise<void> {
  await writeJson(store, STORAGE_KEYS.lockout, { v: VERSION, ...lockout });
}

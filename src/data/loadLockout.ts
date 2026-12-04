import type { Lockout } from '../domain/passcode/Lockout';
import { NO_LOCKOUT } from '../domain/passcode/NO_LOCKOUT';
import type { KeyValueStore } from '../storage/KeyValueStore';
import { readJson } from '../storage/readJson';
import { storedLockoutSchema } from '../storage/schemas/storedLockoutSchema';
import { STORAGE_KEYS } from '../storage/STORAGE_KEYS';

export async function loadLockout(store: KeyValueStore): Promise<Lockout> {
  const stored = await readJson(store, STORAGE_KEYS.lockout, storedLockoutSchema);
  return stored === null ? NO_LOCKOUT : { failures: stored.failures, until: stored.until };
}

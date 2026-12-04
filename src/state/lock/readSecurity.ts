import { storage } from '../../app/storage';
import { loadLockout } from '../../data/loadLockout';
import { loadVault } from '../../data/loadVault';
import { createMemoryStore } from '../../storage/createMemoryStore';
import type { KeyValueStore } from '../../storage/KeyValueStore';
import { snapshotCache } from '../snapshotCache';
import type { Security } from './Security';

export async function readSecurity(): Promise<Security | null> {
  try {
    return await readSecurityFrom(storage);
  } catch {
    const cached = snapshotCache.read();
    return cached === null ? null : readSecurityFrom(createMemoryStore(cached)).catch(() => null);
  }
}

async function readSecurityFrom(store: KeyValueStore): Promise<Security> {
  return { vault: await loadVault(store), lockout: await loadLockout(store) };
}

import { storage } from '../../app/storage';
import { saveVault } from '../../data/saveVault';
import type { LockAfter } from '../../domain/passcode/LockAfter';
import { vaultSaveQueue } from './vaultSaveQueue';
import { vaultState } from './vaultState';

export function setLockAfter(lockAfter: LockAfter): void {
  const current = vaultState.get();
  if (current === null) return;
  const record = { ...current, lockAfter };
  vaultState.set(record);
  vaultSaveQueue.push(() => saveVault(storage, record));
}

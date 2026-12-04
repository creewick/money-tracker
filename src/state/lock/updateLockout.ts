import { storage } from '../../app/storage';
import { saveLockout } from '../../data/saveLockout';
import type { Lockout } from '../../domain/passcode/Lockout';
import { lockoutSaveQueue } from './lockoutSaveQueue';
import { lockoutState } from './lockoutState';

export function updateLockout(lockout: Lockout): void {
  if (lockout.failures === 0 && lockoutState.get().failures === 0) return;
  lockoutState.set(lockout);
  lockoutSaveQueue.push(() => saveLockout(storage, lockout));
}

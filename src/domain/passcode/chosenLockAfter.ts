import type { LockAfter } from './LockAfter';
import { PASSCODE } from './PASSCODE';

export function chosenLockAfter(vault: { lockAfter: LockAfter } | null): LockAfter {
  return vault === null ? PASSCODE.defaultLockAfterMinutes : vault.lockAfter;
}

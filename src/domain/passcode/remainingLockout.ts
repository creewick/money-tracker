import type { Lockout } from './Lockout';

export function remainingLockout(lockout: Lockout, now: number): number {
  return Math.max(0, lockout.until - now);
}

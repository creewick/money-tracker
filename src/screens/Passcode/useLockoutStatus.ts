import { lockoutMessage } from '../../domain/passcode/lockoutMessage';
import { remainingLockout } from '../../domain/passcode/remainingLockout';
import { lockoutState } from '../../state/lock/lockoutState';
import { useValueStore } from '../../state/useValueStore';
import type { LockoutStatus } from './LockoutStatus';
import { useNow } from './useNow';

export function useLockoutStatus(): LockoutStatus {
  const lockout = useValueStore(lockoutState);
  const now = useNow(lockout.until);
  return { message: lockoutMessage(lockout, now), locked: remainingLockout(lockout, now) > 0 };
}

import type { LockAfter } from '../../domain/passcode/LockAfter';

const ON_LAUNCH = 'launch';

export function lockAfterValue(lockAfter: LockAfter): string {
  return lockAfter === null ? ON_LAUNCH : String(lockAfter);
}

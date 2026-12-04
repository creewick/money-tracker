import type { LockAfter } from '../domain/passcode/LockAfter';

export type VaultRecord = { salt: string; wrappedKey: string; check: string; lockAfter: LockAfter };

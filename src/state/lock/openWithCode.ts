import { NO_LOCKOUT } from '../../domain/passcode/NO_LOCKOUT';
import { registerFailure } from '../../domain/passcode/registerFailure';
import { remainingLockout } from '../../domain/passcode/remainingLockout';
import { openVaultRecord } from '../../security/openVaultRecord';
import { lockoutState } from './lockoutState';
import { updateLockout } from './updateLockout';
import { vaultState } from './vaultState';

export async function openWithCode(code: string): Promise<CryptoKey | null> {
  const record = vaultState.get();
  if (record === null || remainingLockout(lockoutState.get(), Date.now()) > 0) return null;
  const key = await openVaultRecord(record, code);
  updateLockout(key === null ? registerFailure(lockoutState.get(), Date.now()) : NO_LOCKOUT);
  return key;
}

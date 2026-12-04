import type { LockStatus } from './LockStatus';
import { lockoutState } from './lockoutState';
import { lockState } from './lockState';
import { readSecurity } from './readSecurity';
import { vaultState } from './vaultState';
import { refreshBiometrics } from './refreshBiometrics';
import type { Security } from './Security';

export async function startLock(): Promise<void> {
  lockState.set('loading');
  await refreshBiometrics();
  const security = await readSecurity();
  if (security !== null) {
    vaultState.set(security.vault);
    lockoutState.set(security.lockout);
  }
  lockState.set(statusOf(security));
}

function statusOf(security: Security | null): LockStatus {
  if (security === null) return 'unavailable';
  return security.vault === null ? 'setup' : 'locked';
}

import { storage } from '../../app/storage';
import { deleteKeys } from '../../data/deleteKeys';
import { NO_LOCKOUT } from '../../domain/passcode/NO_LOCKOUT';
import { lockoutState } from './lockoutState';
import { lockState } from './lockState';
import { dataKeyState } from './dataKeyState';
import { vaultState } from './vaultState';
import { setBiometricEnabled } from './setBiometricEnabled';

export async function resetForgottenPasscode(): Promise<void> {
  await deleteKeys(storage, () => true);
  await setBiometricEnabled(false);
  vaultState.set(null);
  dataKeyState.set(null);
  lockoutState.set(NO_LOCKOUT);
  lockState.set('setup');
  const { reloadAppState } = await import('../reloadAppState');
  await reloadAppState();
}

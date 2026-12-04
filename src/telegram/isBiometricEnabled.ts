import type { BiometricManager } from '@twa-dev/types';

export function isBiometricEnabled(manager: BiometricManager): boolean {
  return manager.isAccessGranted && manager.isBiometricTokenSaved;
}

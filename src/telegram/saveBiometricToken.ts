import type { BiometricManager } from '@twa-dev/types';

export function saveBiometricToken(manager: BiometricManager, token: string): Promise<boolean> {
  return new Promise((resolve) => {
    manager.updateBiometricToken(token, resolve);
  });
}

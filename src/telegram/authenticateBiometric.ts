import type { BiometricManager } from '@twa-dev/types';
import { BIOMETRIC } from './BIOMETRIC';

export function authenticateBiometric(manager: BiometricManager): Promise<string | null> {
  return new Promise((resolve) => {
    manager.authenticate({ reason: BIOMETRIC.unlockReason }, (ok: boolean, token?: string) => {
      resolve(ok && token !== undefined && token !== '' ? token : null);
    });
  });
}

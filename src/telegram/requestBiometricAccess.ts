import type { BiometricManager } from '@twa-dev/types';
import { BIOMETRIC } from './BIOMETRIC';

export function requestBiometricAccess(manager: BiometricManager): Promise<boolean> {
  if (manager.isAccessGranted) return Promise.resolve(true);
  if (manager.isAccessRequested) {
    manager.openSettings();
    return Promise.resolve(false);
  }
  return new Promise((resolve) => {
    manager.requestAccess({ reason: BIOMETRIC.accessReason }, resolve);
  });
}

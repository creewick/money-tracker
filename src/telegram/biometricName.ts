import type { BiometricManager } from '@twa-dev/types';

export function biometricName(manager: BiometricManager): string {
  if (manager.biometricType === 'face') return 'Face ID';
  return 'Touch ID';
}

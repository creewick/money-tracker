import type { BiometricManager } from '@twa-dev/types';
import { getWebApp } from './getWebApp';

export function biometricName(manager: BiometricManager): string {
  if (manager.biometricType === 'face') return 'Face ID';
  return getWebApp()?.platform === 'ios' ? 'Touch ID' : 'Отпечаток пальца';
}

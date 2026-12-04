import type { BiometricManager } from '@twa-dev/types';
import { API_VERSIONS } from './apiVersions';
import { telegramApp } from './telegramApp';

let ready: Promise<BiometricManager | null> | null = null;

export function getBiometrics(): Promise<BiometricManager | null> {
  ready ??= initBiometrics();
  return ready;
}

function initBiometrics(): Promise<BiometricManager | null> {
  const manager = telegramApp(API_VERSIONS.biometrics)?.BiometricManager;
  if (manager === undefined) return Promise.resolve(null);
  return new Promise((resolve) => {
    manager.init(() => {
      resolve(manager.isBiometricAvailable ? manager : null);
    });
  });
}

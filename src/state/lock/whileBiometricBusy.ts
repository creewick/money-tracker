import { biometricBusyState } from './biometricBusyState';

export async function whileBiometricBusy<T>(task: () => Promise<T>): Promise<T> {
  biometricBusyState.set(true);
  try {
    return await task();
  } finally {
    biometricBusyState.set(false);
  }
}

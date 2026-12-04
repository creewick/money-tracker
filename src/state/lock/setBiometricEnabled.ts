import type { BiometricManager } from '@twa-dev/types';
import { exportDataKey } from '../../security/exportDataKey';
import { getBiometrics } from '../../telegram/getBiometrics';
import { requestBiometricAccess } from '../../telegram/requestBiometricAccess';
import { saveBiometricToken } from '../../telegram/saveBiometricToken';
import { refreshBiometrics } from './refreshBiometrics';
import { requireDataKey } from './requireDataKey';
import { whileBiometricBusy } from './whileBiometricBusy';

export async function setBiometricEnabled(enabled: boolean): Promise<void> {
  const manager = await getBiometrics();
  if (manager === null) return;
  await whileBiometricBusy(() => (enabled ? enable(manager) : saveBiometricToken(manager, '')));
  await refreshBiometrics();
}

async function enable(manager: BiometricManager): Promise<boolean> {
  const token = await exportDataKey(requireDataKey());
  if (!(await requestBiometricAccess(manager))) return false;
  return saveBiometricToken(manager, token);
}

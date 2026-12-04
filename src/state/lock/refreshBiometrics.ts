import { biometricName } from '../../telegram/biometricName';
import { getBiometrics } from '../../telegram/getBiometrics';
import { isBiometricEnabled } from '../../telegram/isBiometricEnabled';
import { biometricState } from './biometricState';

export async function refreshBiometrics(): Promise<void> {
  const manager = await getBiometrics();
  if (manager === null) return;
  biometricState.set({
    name: biometricName(manager),
    face: manager.biometricType === 'face',
    enabled: isBiometricEnabled(manager),
  });
}

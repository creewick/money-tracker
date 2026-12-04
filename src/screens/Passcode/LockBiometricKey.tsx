import { biometricState } from '../../state/lock/biometricState';
import { useValueStore } from '../../state/useValueStore';
import { BiometricKey } from './BiometricKey';
import { useBiometricUnlock } from './useBiometricUnlock';

export function LockBiometricKey(): React.JSX.Element | null {
  const biometric = useValueStore(biometricState);
  const attempt = useBiometricUnlock();
  if (biometric === null || attempt === null) return null;
  return <BiometricKey biometric={biometric} onClick={attempt} />;
}

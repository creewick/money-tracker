import type { BiometricStatus } from '../../state/lock/BiometricStatus';
import { FaceIdIcon } from '../../ui/icons/FaceIdIcon';
import { FingerprintIcon } from '../../ui/icons/FingerprintIcon';
import styles from './Passcode.module.css';

type Props = { biometric: BiometricStatus; onClick: () => void };

export function BiometricKey({ biometric, onClick }: Props): React.JSX.Element {
  return (
    <button type="button" className={styles.iconKey} aria-label={biometric.name} onClick={onClick}>
      {biometric.face ? <FaceIdIcon /> : <FingerprintIcon />}
    </button>
  );
}

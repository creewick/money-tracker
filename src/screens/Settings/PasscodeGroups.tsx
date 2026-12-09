import type { BiometricStatus } from '../../state/lock/BiometricStatus';
import { ChangePasscodeGroup } from './ChangePasscodeGroup';
import { LockOptionsGroup } from './LockOptionsGroup';
import styles from './Settings.module.css';

type Props = { biometric: BiometricStatus | null };

export function PasscodeGroups({ biometric }: Props): React.JSX.Element {
  return (
    <div className={styles.groups}>
      <ChangePasscodeGroup />
      <LockOptionsGroup biometric={biometric} />
    </div>
  );
}

import { biometricState } from '../../state/lock/biometricState';
import { useValueStore } from '../../state/useValueStore';
import { Section } from '../../ui/Section/Section';
import { ChangePasscodeGroup } from './ChangePasscodeGroup';
import { LockOptionsGroup } from './LockOptionsGroup';
import styles from './Settings.module.css';

export function PasscodeSection(): React.JSX.Element {
  const biometric = useValueStore(biometricState);
  const title = biometric === null ? 'Код-пароль' : `Код-пароль и ${biometric.name}`;
  const groups = [
    <ChangePasscodeGroup key="change" />,
    <LockOptionsGroup key="lock" biometric={biometric} />,
  ];
  return <Section title={title}>{<div className={styles.groups}>{groups}</div>}</Section>;
}

import { biometricState } from '../../state/lock/biometricState';
import { useValueStore } from '../../state/useValueStore';
import { Section } from '../../ui/Section/Section';
import { PasscodeGroups } from './PasscodeGroups';

export function PasscodeSection(): React.JSX.Element {
  const biometric = useValueStore(biometricState);
  const title = biometric === null ? 'Код-пароль' : `Код-пароль и ${biometric.name}`;
  return (
    <Section title={title} small>
      <PasscodeGroups biometric={biometric} />
    </Section>
  );
}

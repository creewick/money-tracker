import type { BiometricStatus } from '../../state/lock/BiometricStatus';
import { FormGroup } from '../../ui/Form/FormGroup';
import { BiometricSwitch } from './BiometricSwitch';
import { LockAfterField } from './LockAfterField';

type Props = { biometric: BiometricStatus | null };

export function LockOptionsGroup({ biometric }: Props): React.JSX.Element {
  return (
    <FormGroup>
      {biometric === null ? null : <BiometricSwitch biometric={biometric} />}
      <LockAfterField />
    </FormGroup>
  );
}

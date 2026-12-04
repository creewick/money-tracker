import { LOCK_AFTER_OPTIONS } from '../../domain/passcode/LOCK_AFTER_OPTIONS';
import { PASSCODE } from '../../domain/passcode/PASSCODE';
import { vaultState } from '../../state/lock/vaultState';
import { setLockAfter } from '../../state/lock/setLockAfter';
import { useValueStore } from '../../state/useValueStore';
import { SelectField } from '../../ui/Form/SelectField';
import { lockAfterValue } from './lockAfterValue';

const OPTIONS = LOCK_AFTER_OPTIONS.map(({ minutes, label }) => ({
  value: lockAfterValue(minutes),
  label,
}));

const select = (value: string): void => {
  const option = LOCK_AFTER_OPTIONS.find(({ minutes }) => lockAfterValue(minutes) === value);
  if (option !== undefined) setLockAfter(option.minutes);
};

export function LockAfterField(): React.JSX.Element {
  const lockAfter = useValueStore(vaultState)?.lockAfter ?? PASSCODE.defaultLockAfterMinutes;
  const value = lockAfterValue(lockAfter);
  return <SelectField label="Запрашивать код" value={value} options={OPTIONS} onChange={select} />;
}

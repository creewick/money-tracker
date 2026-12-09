import { useId } from 'react';
import type { InfoHandler } from './InfoHandler';
import { SwitchInput } from './SwitchInput';
import { SwitchLabel } from './SwitchLabel';
import styles from './Form.module.css';

type SwitchFieldProps = {
  label: string;
  checked: boolean;
  disabled?: boolean | undefined;
  onChange: (checked: boolean) => void;
  onInfo?: InfoHandler | undefined;
};

export function SwitchField({ label, onInfo, ...input }: SwitchFieldProps): React.JSX.Element {
  const id = useId();
  return (
    <label className={styles.row} htmlFor={id}>
      <SwitchLabel label={label} onInfo={onInfo} />
      <SwitchInput {...input} id={id} />
    </label>
  );
}

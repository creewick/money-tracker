import type { HTMLAttributes } from 'react';
import { onValue } from './onValue';
import styles from './Form.module.css';

type Props = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: 'text' | 'date';
  inputMode?: HTMLAttributes<HTMLInputElement>['inputMode'];
  placeholder?: string;
};

export function InputField({ label, onChange, ...input }: Props): React.JSX.Element {
  return (
    <label className={styles.row}>
      <span>{label}</span>
      <input className={styles.input} {...input} onChange={onValue(onChange)} />
    </label>
  );
}

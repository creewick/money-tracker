import { onSelectValue } from './onSelectValue';
import type { SelectOption } from './SelectOption';
import styles from './Form.module.css';

type Props = {
  label: string;
  value: string;
  options: readonly SelectOption[];
  onChange: (value: string) => void;
};

export function SelectField({ label, value, options, onChange }: Props): React.JSX.Element {
  const items = options.map((o) => <option key={o.value} value={o.value} label={o.label} />);
  const select = { className: styles.select, value, onChange: onSelectValue(onChange) };
  return (
    <label className={styles.row}>
      <span>{label}</span>
      <select {...select}>{items}</select>
    </label>
  );
}

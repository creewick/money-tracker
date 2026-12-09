import { onChecked } from './onChecked';
import styles from './Form.module.css';

type Props = {
  id: string;
  checked: boolean;
  disabled?: boolean | undefined;
  onChange: (checked: boolean) => void;
};

export function SwitchInput({ id, checked, disabled, onChange }: Props): React.JSX.Element {
  const attributes = { type: 'checkbox', role: 'switch', className: styles.switch } as const;
  return <input {...attributes} {...{ id, checked, disabled }} onChange={onChecked(onChange)} />;
}

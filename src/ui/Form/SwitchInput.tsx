import { onChecked } from './onChecked';
import styles from './Form.module.css';

type Props = { id: string; checked: boolean; onChange: (checked: boolean) => void };

export function SwitchInput({ id, checked, onChange }: Props): React.JSX.Element {
  const attributes = { type: 'checkbox', role: 'switch', className: styles.switch } as const;
  return <input {...attributes} {...{ id, checked }} onChange={onChecked(onChange)} />;
}

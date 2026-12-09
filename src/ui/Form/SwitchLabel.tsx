import type { InfoHandler } from './InfoHandler';
import { OptionalInfoButton } from './OptionalInfoButton';
import styles from './Form.module.css';

type Props = { label: string; onInfo?: InfoHandler | undefined };

export function SwitchLabel({ label, onInfo }: Props): React.JSX.Element {
  return (
    <span className={styles.labelWithInfo}>
      {label}
      <OptionalInfoButton onInfo={onInfo} />
    </span>
  );
}

import { ValueWithUnit } from '../ValueWithUnit';
import type { ShareLine } from './ShareLine';
import styles from './ShareLines.module.css';

export function ShareLineView({ line }: { line: ShareLine }): React.JSX.Element {
  const figure = { value: String(line.percent), unit: `% ${line.label}`, unitClass: styles.unit };
  return (
    <span className={styles.line}>
      <i className={styles.dot} style={{ '--c': line.color }} />
      <span className={styles.figure}>{<ValueWithUnit {...figure} />}</span>
    </span>
  );
}

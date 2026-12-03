import type { ShareLine } from './ShareLine';
import styles from './ShareLines.module.css';

export function ShareLineView({ line }: { line: ShareLine }): React.JSX.Element {
  return (
    <span className={styles.line}>
      <i className={styles.dot} style={{ '--c': line.color }} />
      <span>{line.percent}</span>
      <span className={styles.unit}>% {line.label}</span>
    </span>
  );
}

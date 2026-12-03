import type { ShareLine } from './ShareLine';
import { ShareLineView } from './ShareLineView';
import styles from './ShareLines.module.css';

export function ShareLines({ lines }: { lines: readonly ShareLine[] }): React.JSX.Element {
  return (
    <span className={styles.lines}>
      {lines.map((line) => (
        <ShareLineView key={line.key} line={line} />
      ))}
    </span>
  );
}

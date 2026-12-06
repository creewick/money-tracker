import { GAUGE_MARK_SHAPE } from './GAUGE_MARK_SHAPE';
import { GaugeTurn } from './GaugeTurn';
import styles from './gauge.module.css';

export function GaugeMark(): React.JSX.Element {
  return (
    <GaugeTurn>
      <circle className={styles.mark} {...GAUGE_MARK_SHAPE} />
    </GaugeTurn>
  );
}

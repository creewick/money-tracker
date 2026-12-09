import { PERCENT } from './TREND_BAR';
import styles from './TrendFigures.module.css';

export function TrendBarFill({ share }: { share: number }): React.JSX.Element {
  return <span className={styles.fill} style={{ width: `${String(share * PERCENT)}%` }} />;
}

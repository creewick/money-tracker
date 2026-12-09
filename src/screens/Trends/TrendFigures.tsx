import type { Trend } from '../../domain/trends/Trend';
import { TrendRows } from './TrendRows';
import { trendSentence } from './trendSentence';
import styles from './TrendFigures.module.css';

export function TrendFigures({ trend }: { trend: Trend }): React.JSX.Element {
  return (
    <>
      <p className={styles.sentence}>{trendSentence(trend)}</p>
      <TrendRows trend={trend} />
    </>
  );
}

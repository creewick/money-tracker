import type { TrendRowData } from './TrendRowData';
import { TrendRowList } from './TrendRowList';
import styles from './TrendFigures.module.css';

type Props = { sentence: string; rows: readonly TrendRowData[] };

export function YearTrendBody({ sentence, rows }: Props): React.JSX.Element {
  return (
    <>
      <p className={styles.sentence}>{sentence}</p>
      <TrendRowList rows={rows} />
    </>
  );
}

import { ChartArtBalance } from './ChartArtBalance';
import { ChartArtCategories } from './ChartArtCategories';
import { ChartArtOperations } from './ChartArtOperations';
import { ChartArtPlanned } from './ChartArtPlanned';
import type { ChartArt } from './CHART_PAGES';
import styles from './ChartArt.module.css';

const ARTS = {
  balance: ChartArtBalance,
  operations: ChartArtOperations,
  planned: ChartArtPlanned,
  categories: ChartArtCategories,
} as const;

/** Маленькая картинка графика 34×34, как у иконок плиток. */
export function ChartArtIcon({ art }: { art: ChartArt }): React.JSX.Element {
  const Art = ARTS[art];
  return (
    <svg className={styles.icon} viewBox="0 0 34 34" aria-hidden="true">
      {<Art />}
    </svg>
  );
}

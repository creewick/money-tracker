import { periodSubtitle } from '../../domain/periods/periodSubtitle';
import { SummaryFigure } from './SummaryFigure';
import type { ViewProps } from './ViewProps';
import styles from './Operations.module.css';

export function SummaryHead({ data, chart, bars }: ViewProps): React.JSX.Element {
  const total = bars.values.reduce((sum, value) => sum + value, 0);
  const subtitle = periodSubtitle({ ...chart, total, today: data.today });
  return (
    <div className={styles.head}>
      <SummaryFigure label="Потрачено" value={total} />
      <span className={styles.range}>{subtitle}</span>
    </div>
  );
}

import type { DateSpan } from '../../domain/analytics/DateSpan';
import { formatBucket } from '../../domain/periods/formatBucket';
import { SummaryFigure } from './SummaryFigure';
import type { ViewProps } from './ViewProps';
import styles from './Operations.module.css';

const HALF = 0.5;

type Props = { view: ViewProps; index: number; bucket: DateSpan };

export function SummaryTip({ view, index, bucket }: Props): React.JSX.Element {
  const place = { '--share': (index + HALF) / view.bars.values.length };
  const label = formatBucket(bucket, view.chart.mode);
  return (
    <div className={styles.tip} style={place}>
      <SummaryFigure label={label} value={view.bars.values[index] ?? 0} />
    </div>
  );
}

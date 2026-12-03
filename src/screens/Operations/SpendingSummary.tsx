import { SummaryHead } from './SummaryHead';
import { SummaryTip } from './SummaryTip';
import type { ViewProps } from './ViewProps';
import styles from './Operations.module.css';

export function SpendingSummary(props: ViewProps): React.JSX.Element {
  const index = props.chart.selected ?? -1;
  const bucket = props.bars.buckets[index];
  return (
    <div className={styles.summary} data-selected={bucket !== undefined}>
      <SummaryHead {...props} />
      {bucket === undefined ? null : <SummaryTip view={props} index={index} bucket={bucket} />}
    </div>
  );
}

import { ModeBar } from './ModeBar';
import { SpendingPager } from './SpendingPager';
import { SpendingSummary } from './SpendingSummary';
import type { ViewProps } from './ViewProps';
import styles from './Operations.module.css';

export function ChartSection(props: ViewProps): React.JSX.Element {
  return (
    <section className={styles.chartSection}>
      {props.wide ? null : <ModeBar {...props} />}
      <SpendingSummary {...props} />
      <SpendingPager {...props} />
    </section>
  );
}

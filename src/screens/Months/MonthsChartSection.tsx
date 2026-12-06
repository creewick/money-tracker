import { MonthsPager } from './MonthsPager';
import { MonthsSpanBar } from './MonthsSpanBar';
import { MonthsSummary } from './MonthsSummary';
import type { MonthsViewProps } from './MonthsViewProps';
import styles from './Months.module.css';

export function MonthsChartSection(view: MonthsViewProps): React.JSX.Element {
  return (
    <section className={styles.chartSection}>
      {view.wide ? null : <MonthsSpanBar {...view} />}
      <MonthsSummary {...view} />
      <MonthsPager {...view} />
    </section>
  );
}

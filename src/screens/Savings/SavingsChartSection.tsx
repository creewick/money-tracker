import { SavingsPager } from './SavingsPager';
import { SavingsSpanBar } from './SavingsSpanBar';
import { SavingsSummary } from './SavingsSummary';
import type { SavingsViewProps } from './SavingsViewProps';
import styles from '../Months/Months.module.css';

export function SavingsChartSection(view: SavingsViewProps): React.JSX.Element {
  return (
    <section className={styles.chartSection}>
      {view.wide ? null : <SavingsSpanBar {...view} />}
      <SavingsSummary {...view} />
      <SavingsPager {...view} />
    </section>
  );
}

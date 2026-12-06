import { MonthsHead } from './MonthsHead';
import type { MonthsViewProps } from './MonthsViewProps';
import { MonthsTip } from './MonthsTip';
import { selectedTip } from './selectedTip';
import { usePageData } from './usePageData';
import styles from './Months.module.css';

export function MonthsSummary(view: MonthsViewProps): React.JSX.Element {
  const months = usePageData(view);
  const tip = selectedTip(view, months);
  return (
    <div className={styles.summary} data-selected={tip !== null}>
      <MonthsHead view={view} months={months} />
      {tip === null ? null : <MonthsTip tip={tip} view={view} count={months.length} />}
    </div>
  );
}

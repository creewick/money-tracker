import { monthSpanLabel } from '../../domain/monthly/monthSpanLabel';
import { MonthFigure } from '../Months/MonthFigure';
import { savingsHeadFigure } from './savingsHeadFigure';
import type { SavingsViewProps } from './SavingsViewProps';
import styles from '../Months/Months.module.css';

export function SavingsHead(view: SavingsViewProps): React.JSX.Element {
  const { label, value } = savingsHeadFigure(view);
  return (
    <div className={styles.head}>
      <MonthFigure label={label} value={value} />
      <span className={styles.range}>{monthSpanLabel(view.page, view.span)}</span>
    </div>
  );
}

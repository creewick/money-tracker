import type { MonthData } from '../../domain/monthly/MonthData';
import { averageMonth } from '../../domain/monthly/averageMonth';
import { formatKindAmount } from '../../domain/monthly/formatKindAmount';
import { monthSpanLabel } from '../../domain/monthly/monthSpanLabel';
import { MonthFigure } from './MonthFigure';
import { MONTH_LOOKS } from './MONTH_LOOKS';
import type { MonthsViewProps } from './MonthsViewProps';
import styles from './Months.module.css';

type Props = { view: MonthsViewProps; months: readonly MonthData[] };

export function MonthsHead({ view: { kind, page, span }, months }: Props): React.JSX.Element {
  const average = averageMonth(months, kind);
  const value = average === null ? '—' : formatKindAmount(average, kind);
  return (
    <div className={styles.head}>
      <MonthFigure label={MONTH_LOOKS[kind].caption} value={value} />
      <span className={styles.range}>{monthSpanLabel(page, span)}</span>
    </div>
  );
}

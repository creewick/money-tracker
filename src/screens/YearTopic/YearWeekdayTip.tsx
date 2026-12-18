import { formatAmount } from '../../domain/format/formatAmount';
import { WEEK_LENGTH } from '../../domain/year/WEEK_LENGTH';
import { weekdayTitle } from '../../domain/year/weekdayTitle';
import { MonthFigure } from '../Months/MonthFigure';
import styles from '../Months/Months.module.css';

const HALF = 0.5;

type Props = { values: readonly number[]; selected: number };

export function YearWeekdayTip({ values, selected }: Props): React.JSX.Element {
  const share = (selected + HALF) / WEEK_LENGTH;
  return (
    <div className={styles.tip} style={{ '--share': share }}>
      <MonthFigure label={weekdayTitle(selected)} value={formatAmount(values[selected] ?? 0)} />
    </div>
  );
}

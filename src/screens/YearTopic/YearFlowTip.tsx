import { formatAmount } from '../../domain/format/formatAmount';
import { formatMonthName } from '../../domain/format/formatMonthName';
import { yearMonths } from '../../domain/year/yearMonths';
import type { YearFlow } from '../../domain/year/YearFlow';
import { MonthFigure } from '../Months/MonthFigure';
import type { YearFigures } from '../Year/YearFigures';
import { flowAmount } from './flowAmount';
import styles from '../Months/Months.module.css';

const HALF = 0.5;

type Props = { figures: YearFigures; flow: YearFlow; selected: number };

export function YearFlowTip({ figures, flow, selected }: Props): React.JSX.Element {
  const month = figures.months[selected];
  const label = formatMonthName(yearMonths(figures.year)[selected] ?? '');
  const value = formatAmount(month === undefined ? 0 : flowAmount(month, flow));
  return (
    <div className={styles.tip} style={{ '--share': (selected + HALF) / figures.months.length }}>
      <MonthFigure label={label} value={value} />
    </div>
  );
}

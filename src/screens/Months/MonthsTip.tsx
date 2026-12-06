import { formatKindAmount } from '../../domain/monthly/formatKindAmount';
import type { MonthTip } from '../../domain/monthly/MonthTip';
import { MonthFigure } from './MonthFigure';
import type { MonthsViewProps } from './MonthsViewProps';
import { TipSplit } from './TipSplit';
import styles from './Months.module.css';

const HALF = 0.5;
const APPROXIMATELY = '≈ ';

type Props = { tip: MonthTip; view: MonthsViewProps; count: number };

export function MonthsTip({ tip, view, count }: Props): React.JSX.Element {
  const share = ((view.selected ?? 0) + HALF) / count;
  const value = `${tip.approximate ? APPROXIMATELY : ''}${formatKindAmount(tip.total, view.kind)}`;
  return (
    <div className={styles.tip} style={{ '--share': share }}>
      <MonthFigure label={tip.label} value={value} />
      {tip.split === null ? null : <TipSplit {...tip.split} />}
    </div>
  );
}

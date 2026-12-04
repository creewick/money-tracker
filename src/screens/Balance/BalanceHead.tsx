import { balancePointLabel } from '../../domain/balance/balancePointLabel';
import { findBalancePoint } from '../../domain/balance/findBalancePoint';
import { headlineDate } from '../../domain/balance/headlineDate';
import { formatPeriod } from '../../domain/periods/formatPeriod';
import { BalanceReadout } from './BalanceReadout';
import type { BalanceViewProps } from './BalanceViewProps';
import styles from './Balance.module.css';

export function BalanceHead({ forecast, chart }: BalanceViewProps): React.JSX.Element {
  const { last } = forecast.timeline;
  const point = findBalancePoint(forecast.timeline, headlineDate(chart.period, last));
  const label = point === null ? 'Баланс' : balancePointLabel(point);
  const caption = formatPeriod(chart.period, chart.mode);
  return <div className={styles.head}>{<BalanceReadout {...{ label, point, caption }} />}</div>;
}

import type { DateSpan } from '../../domain/analytics/DateSpan';
import type { BalancePoint } from '../../domain/balance/BalancePoint';
import { daysBetween } from '../../domain/dates/daysBetween';
import { yearOf } from '../../domain/dates/yearOf';
import { formatDayMonth } from '../../domain/format/formatDayMonth';
import { BalanceReadout } from './BalanceReadout';
import styles from './Balance.module.css';

type Props = { point: BalancePoint; period: DateSpan };

export function BalanceTip({ point, period }: Props): React.JSX.Element {
  const span = Math.max(1, daysBetween(period.from, period.to));
  const place = { '--share': daysBetween(period.from, point.date) / span };
  const label = point.forecast ? 'Прогноз' : 'Баланс';
  const caption = `${formatDayMonth(point.date)} ${yearOf(point.date)}`;
  const readout = <BalanceReadout {...{ label, point, caption }} />;
  return <div {...{ className: styles.tip, style: place, children: readout }} />;
}

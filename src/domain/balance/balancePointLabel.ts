import { formatDayMonth } from '../format/formatDayMonth';
import type { BalancePoint } from './BalancePoint';

export function balancePointLabel(point: BalancePoint): string {
  return `${point.forecast ? 'Прогноз' : 'Баланс'} на ${formatDayMonth(point.date)}`;
}

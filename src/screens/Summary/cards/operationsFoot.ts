import { addDays } from '../../../domain/dates/addDays';
import { daysBetween } from '../../../domain/dates/daysBetween';
import { formatDayMonth } from '../../../domain/format/formatDayMonth';
import { formatMoney } from '../../../domain/format/formatMoney';
import { lastStatementDate } from '../../../domain/summary/lastStatementDate';
import type { SummaryInput } from './SummaryInput';
import { weekSpending } from './weekSpending';

const STALE_DAYS = 3;

export function operationsFoot(input: SummaryInput): string {
  const last = lastStatementDate(input.ledger);
  if (last !== null && daysBetween(last, input.today) >= STALE_DAYS) {
    return `Загрузите выписку с ${formatDayMonth(addDays(last, 1))}`;
  }
  return `За неделю ${formatMoney(weekSpending(input).reduce((sum, value) => sum + value, 0))}`;
}

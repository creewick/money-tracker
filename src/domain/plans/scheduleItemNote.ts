import { formatDayMonth } from '../format/formatDayMonth';
import { formatSignedAmount } from '../format/formatSignedAmount';
import { NBSP } from '../format/NBSP';
import { daysAheadText } from './daysAheadText';
import { REPEAT_NOTES } from './REPEAT_NOTES';
import type { ScheduleInput } from './ScheduleInput';
import type { ScheduleItem } from './ScheduleItem';

type Moment = Pick<ScheduleInput, 'last' | 'today'>;

export function scheduleItemNote(item: ScheduleItem, moment: Moment): string {
  const day = formatDayMonth(item.date);
  if (item.source === 'history') return `${day} · по истории`;
  return `${planState(item, moment, day)}${REPEAT_NOTES[item.plan.repeat]}`;
}

function planState(item: ScheduleItem & { source: 'plan' }, moment: Moment, day: string): string {
  const { payment, plan } = item;
  if (payment !== null) return `✓ ${formatDayMonth(payment.date)}${paidAmount(item)}`;
  if (item.date <= moment.last)
    return `${day} · ${plan.merchantKey === '' ? 'прошло' : 'нет в выписке'}`;
  return `${day} · ${daysAheadText(moment.today, item.date)}`;
}

function paidAmount({ payment, amount, plan }: ScheduleItem & { source: 'plan' }): string {
  if (payment === null || (!plan.averaged && Math.abs(payment.amount - amount) < 1)) return '';
  return ` · ${formatSignedAmount(payment.amount)}${NBSP}₸`;
}

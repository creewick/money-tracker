import type { DateSpan } from '../analytics/DateSpan';
import { lastDayOfMonth } from '../dates/lastDayOfMonth';
import { historyItems } from './historyItems';
import { planOccurrences } from './planOccurrences';
import type { ScheduledPlan } from './ScheduledPlan';
import type { ScheduleInput } from './ScheduleInput';
import type { ScheduleItem } from './ScheduleItem';
import { scheduleStart } from './scheduleStart';

export function monthSchedule(input: ScheduleInput, month: string): ScheduleItem[] {
  const span = { from: `${month}-01`, to: lastDayOfMonth(month) };
  const start = scheduleStart(input.last, input.today);
  const ahead = { from: start > span.from ? start : span.from, to: span.to };
  const planned = input.model.plans.flatMap((plan) => planItems(plan, span));
  const found = input.model.recurring.flatMap((p) => historyItems(p, ahead, input.last));
  return [...planned, ...found].sort((a, b) => a.date.localeCompare(b.date));
}

function planItems(scheduled: ScheduledPlan, span: DateSpan): ScheduleItem[] {
  const { plan, amount, payments } = scheduled;
  return planOccurrences(plan, span).map((date) => {
    const payment = payments.get(date) ?? null;
    return { source: 'plan', date, amount, categoryId: plan.categoryId, plan, payment };
  });
}

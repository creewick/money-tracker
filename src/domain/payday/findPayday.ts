import { daysBetween } from '../dates/daysBetween';
import type { ScheduleItem } from '../plans/ScheduleItem';
import { balanceOnEve } from './balanceOnEve';
import { lastSalaryDate } from './lastSalaryDate';
import { nextSalaryItem } from './nextSalaryItem';
import type { Payday } from './Payday';
import type { PaydayInput } from './PaydayInput';
import { PAYDAY_RULES } from './PAYDAY_RULES';
import { usualPayday } from './usualPayday';

export function findPayday(input: PaydayInput): Payday | null {
  const item = nextSalaryItem(input.schedule);
  return item === null ? null : paydayOf(input, item);
}

function paydayOf(input: PaydayInput, item: ScheduleItem): Payday {
  const eveBalance = balanceOnEve(input.timeline, item.date);
  const details = { amount: item.amount, eveBalance, usualDate: usualPayday(item) };
  return { ...paydayTiming(input, item), ...details };
}

function paydayTiming({ schedule, operations }: PaydayInput, item: ScheduleItem) {
  const days = Math.max(0, daysBetween(schedule.today, item.date));
  const last = lastSalaryDate(operations, schedule.today);
  const cycle = last === null ? PAYDAY_RULES.defaultCycleDays : daysBetween(last, item.date);
  return { date: item.date, days, cycle: Math.max(1, days, cycle) };
}

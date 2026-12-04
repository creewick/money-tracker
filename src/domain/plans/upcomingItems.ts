import { monthSchedule } from './monthSchedule';
import type { ScheduleInput } from './ScheduleInput';
import type { ScheduleItem } from './ScheduleItem';
import { scheduleStart } from './scheduleStart';

export function upcomingItems(input: ScheduleInput, month: string): ScheduleItem[] {
  const start = scheduleStart(input.last, input.today);
  const due = (item: ScheduleItem): boolean => item.source === 'history' || item.payment === null;
  return monthSchedule(input, month).filter((item) => item.date >= start && due(item));
}

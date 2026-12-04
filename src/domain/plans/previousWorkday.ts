import { addDays } from '../dates/addDays';
import { isDayOff } from './isDayOff';
import { PLAN_RULES } from './PLAN_RULES';

export function previousWorkday(date: string): string {
  let day = date;
  for (let step = 0; step < PLAN_RULES.maxShiftDays && isDayOff(day); step += 1) {
    day = addDays(day, -1);
  }
  return day;
}

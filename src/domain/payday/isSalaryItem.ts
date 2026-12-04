import type { ScheduleItem } from '../plans/ScheduleItem';
import { PAYDAY_RULES } from './PAYDAY_RULES';

export function isSalaryItem(item: ScheduleItem): boolean {
  return item.categoryId === PAYDAY_RULES.salaryCategoryId && item.amount > 0;
}

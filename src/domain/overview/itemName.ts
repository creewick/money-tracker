import { prettyMerchantName } from '../merchants/prettyMerchantName';
import type { ScheduleItem } from '../plans/ScheduleItem';
import { shortName } from './shortName';

export function itemName(item: ScheduleItem): string {
  return shortName(item.source === 'plan' ? item.plan.name : prettyMerchantName(item.name));
}

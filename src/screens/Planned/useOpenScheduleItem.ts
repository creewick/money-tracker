import { useNavigation } from '../../app/useNavigation';
import type { ScheduleItem } from '../../domain/plans/ScheduleItem';
import { adoptScheduleItem } from './adoptScheduleItem';

export function useOpenScheduleItem(item: ScheduleItem, last: string): () => void {
  const { open } = useNavigation();
  const planId = (): string =>
    item.source === 'plan' ? item.plan.id : adoptScheduleItem({ ...item, last });
  return () => {
    open({ name: 'plan', planId: planId() });
  };
}

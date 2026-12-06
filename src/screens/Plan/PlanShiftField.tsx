import { Segmented } from '../../ui/Segmented/Segmented';
import type { PlanSectionProps } from './PlanSectionProps';
import styles from './PlanShiftField.module.css';

const SHIFTS = {
  label: 'Перенос с выходного',
  options: [
    { value: 'before', label: 'До даты' },
    { value: 'after', label: 'После даты' },
  ],
} as const;

export function PlanShiftField({ plan, update }: PlanSectionProps): React.JSX.Element | null {
  if (!plan.earlierOnDayOff) return null;
  const value = plan.laterOnDayOff ? 'after' : 'before';
  const change = (shift: string): void => {
    update({ laterOnDayOff: shift === 'after' });
  };
  return (
    <div className={styles.shift}>{<Segmented {...SHIFTS} {...{ value }} onChange={change} />}</div>
  );
}

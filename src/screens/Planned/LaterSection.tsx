import { monthSchedule } from '../../domain/plans/monthSchedule';
import { plannedMonths } from '../../domain/plans/plannedMonths';
import type { ScheduleInput } from '../../domain/plans/ScheduleInput';
import { unscheduledPlans } from '../../domain/plans/unscheduledPlans';
import { usePlans } from '../../state/usePlans';
import { Section } from '../../ui/Section/Section';
import { LaterRow } from './LaterRow';
import styles from './Planned.module.css';

export function LaterSection({ input }: { input: ScheduleInput }): React.JSX.Element | null {
  const shown = plannedMonths(input.today).flatMap((month) => monthSchedule(input, month));
  const later = unscheduledPlans(usePlans(), shown);
  if (later.length === 0) return null;
  const rows = later.map((plan) => <LaterRow key={plan.id} plan={plan} today={input.today} />);
  return <Section title="Позже и в прошлом">{<div className={styles.group}>{rows}</div>}</Section>;
}

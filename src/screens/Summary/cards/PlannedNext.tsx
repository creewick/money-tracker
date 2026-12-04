import { upcomingItems } from '../../../domain/plans/upcomingItems';
import type { PlannedCardProps } from './PlannedCardProps';
import { PlannedNextLine } from './PlannedNextLine';

export function PlannedNext({ input, month }: PlannedCardProps): React.JSX.Element {
  const next = upcomingItems(input, month)[0];
  if (next === undefined) return <span>Платежей до конца месяца нет</span>;
  const name = next.source === 'plan' ? next.plan.name : next.name;
  return <PlannedNextLine name={name} date={next.date} amount={next.amount} />;
}

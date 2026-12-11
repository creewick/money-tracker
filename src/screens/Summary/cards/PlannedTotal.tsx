import { formatAmount } from '../../../domain/format/formatAmount';
import { scheduleTotals } from '../../../domain/plans/scheduleTotals';
import { upcomingItems } from '../../../domain/plans/upcomingItems';
import { CardValue } from '../../../ui/GlassCard/CardValue';
import type { PlannedCardProps } from './PlannedCardProps';

export function PlannedTotal({ input, month }: PlannedCardProps): React.JSX.Element {
  const { expense } = scheduleTotals(upcomingItems(input, month));
  return <CardValue unit="₸">{formatAmount(expense)}</CardValue>;
}

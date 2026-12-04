import { formatAmount } from '../../../domain/format/formatAmount';
import { MONTHS_GENITIVE } from '../../../domain/format/MONTHS_GENITIVE';
import { NBSP } from '../../../domain/format/NBSP';
import { dateParts } from '../../../domain/dates/dateParts';
import { scheduleTotals } from '../../../domain/plans/scheduleTotals';
import { upcomingItems } from '../../../domain/plans/upcomingItems';
import { ValueWithCaption } from '../../../ui/GlassCard/ValueWithCaption';
import type { PlannedCardProps } from './PlannedCardProps';

export function PlannedValue({ input, month }: PlannedCardProps): React.JSX.Element {
  const { expense } = scheduleTotals(upcomingItems(input, month));
  const caption = `до${NBSP}конца ${MONTHS_GENITIVE[dateParts(`${month}-01`).month - 1] ?? ''}`;
  return <ValueWithCaption value={formatAmount(expense)} unit="₸" caption={caption} />;
}

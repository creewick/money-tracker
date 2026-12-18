import { formatAmount } from '../../../domain/format/formatAmount';
import { formatDayMonth } from '../../../domain/format/formatDayMonth';
import type { DatedValue } from '../../../domain/dates/DatedValue';
import { CardValue } from '../../../ui/GlassCard/CardValue';
import { ValueWithCaption } from '../../../ui/GlassCard/ValueWithCaption';

export function BalanceValue({ total }: { total: DatedValue | null }): React.JSX.Element {
  if (total === null) return <CardValue>—</CardValue>;
  const caption = `на ${formatDayMonth(total.date)}`;
  return <ValueWithCaption value={formatAmount(total.value)} unit="₸" caption={caption} />;
}

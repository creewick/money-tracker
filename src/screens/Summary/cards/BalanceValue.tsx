import { formatAmount } from '../../../domain/format/formatAmount';
import { formatDayMonth } from '../../../domain/format/formatDayMonth';
import type { Ledger } from '../../../domain/summary/Ledger';
import { totalBalance } from '../../../domain/summary/totalBalance';
import { CardValue } from '../../../ui/GlassCard/CardValue';
import { ValueWithCaption } from '../../../ui/GlassCard/ValueWithCaption';

export function BalanceValue({ ledger }: { ledger: Ledger }): React.JSX.Element {
  const total = totalBalance(ledger);
  if (total === null) return <CardValue>—</CardValue>;
  const caption = `на ${formatDayMonth(total.date)}`;
  return <ValueWithCaption value={formatAmount(total.value)} unit="₸" caption={caption} inline />;
}

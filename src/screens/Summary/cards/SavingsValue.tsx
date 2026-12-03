import { formatAmount } from '../../../domain/format/formatAmount';
import { formatSignedAmount } from '../../../domain/format/formatSignedAmount';
import { NBSP } from '../../../domain/format/NBSP';
import { ValueWithCaption } from '../../../ui/GlassCard/ValueWithCaption';

export function SavingsValue({ ends }: { ends: readonly (number | null)[] }): React.JSX.Element {
  const current = ends.at(-1) ?? 0;
  const previous = ends.slice(0, -1).at(-1) ?? null;
  const caption =
    previous === null
      ? 'на счетах депозитов'
      : `${formatSignedAmount(current - previous)}${NBSP}₸ за месяц`;
  return <ValueWithCaption value={formatAmount(current)} unit="₸" caption={caption} />;
}

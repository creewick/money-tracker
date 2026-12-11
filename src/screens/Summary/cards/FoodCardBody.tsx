import { formatAmount } from '../../../domain/format/formatAmount';
import { ColumnRows } from '../../../ui/Columns/ColumnRows';
import type { ColumnItem } from '../../../ui/Columns/ColumnItem';
import { CardValue } from '../../../ui/GlassCard/CardValue';

type Props = { total: number; items: readonly ColumnItem[] };

export function FoodCardBody({ total, items }: Props): React.JSX.Element {
  return (
    <>
      <CardValue unit="₸">{formatAmount(total)}</CardValue>
      <ColumnRows items={items} />
    </>
  );
}

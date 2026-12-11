import { formatAmount } from '../../../domain/format/formatAmount';
import type { CategoryAmount } from '../../../domain/summary/CategoryAmount';
import { CardValue } from '../../../ui/GlassCard/CardValue';

export function CategoriesTotal({ rows }: { rows: readonly CategoryAmount[] }): React.JSX.Element {
  const total = rows.reduce((sum, row) => sum + row.amount, 0);
  return <CardValue unit="₸">{formatAmount(total)}</CardValue>;
}

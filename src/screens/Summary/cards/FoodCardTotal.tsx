import { formatAmount } from '../../../domain/format/formatAmount';
import { CardValue } from '../../../ui/GlassCard/CardValue';

export function FoodCardTotal({ total }: { total: number }): React.JSX.Element {
  return <CardValue unit="₸">{formatAmount(total)}</CardValue>;
}
